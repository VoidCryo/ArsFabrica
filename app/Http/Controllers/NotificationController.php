<?php

namespace App\Http\Controllers;

use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;

class NotificationController extends Controller
{
    private const FILTERS = ["all", "unread", "read"];

    public function index(Request $request)
    {
        $user = $request->user();

        $filter = $request->input("filter");
        $filter = in_array($filter, self::FILTERS, true) ? $filter : "all";

        $query = $user->notifications()->latest();

        if ($filter === "unread") {
            $query->whereNull("read_at");
        } elseif ($filter === "read") {
            $query->whereNotNull("read_at");
        }

        $total = $user->notifications()->count();
        $unread = $user->unreadNotifications()->count();

        $notifications = $query->paginate(10)->withQueryString();

        // Setelah menghapus item terakhir di sebuah halaman, kembali ke halaman terakhir yang masih ada.
        if ($notifications->isEmpty() && $notifications->currentPage() > 1) {
            return redirect()->route("notifications.index", [
                "filter" => $filter === "all" ? null : $filter,
                "page" => max($notifications->lastPage(), 1),
            ]);
        }

        return Inertia::render("notifications", [
            "notifications" => $notifications,
            "filter" => $filter,
            "unreadCount" => $unread,
            "counts" => [
                "all" => $total,
                "unread" => $unread,
                "read" => $total - $unread,
            ],
        ]);
    }

    public function markAsRead(Request $request, string $notification)
    {
        $request
            ->user()
            ->notifications()
            ->where("id", $notification)
            ->first()
            ?->markAsRead();

        return back();
    }

    public function markAsUnread(Request $request, string $notification)
    {
        $request
            ->user()
            ->notifications()
            ->where("id", $notification)
            ->update(["read_at" => null]);

        return back();
    }

    public function markAllAsRead(Request $request)
    {
        $request->user()->unreadNotifications->markAsRead();

        return back();
    }

    public function destroy(
        Request $request,
        string $notification,
    ): RedirectResponse {
        return $this->runAction(
            fn() => $request
                ->user()
                ->notifications()
                ->where("id", $notification)
                ->delete() > 0,
            __("Notification deleted."),
            __("Failed to delete notification."),
        );
    }

    public function destroyMany(Request $request): RedirectResponse
    {
        $scope = $request->input("scope") === "read" ? "read" : "all";
        $user = $request->user();

        return $this->runAction(
            function () use ($user, $scope) {
                $query = $user->notifications();

                if ($scope === "read") {
                    $query->whereNotNull("read_at");
                }

                $query->delete();

                return true;
            },
            $scope === "read"
                ? __("Read notifications deleted.")
                : __("All notifications deleted."),
            __("Failed to delete notifications."),
        );
    }
}
