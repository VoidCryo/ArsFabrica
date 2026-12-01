import type { Profile } from '@/types/auth'

export type AppNotification = {
  id: string
  type: string
  data: {
    title: string
    message: string
    [key: string]: unknown
  }
  read_at: string | null
  created_at: string
  [key: string]: unknown
}

export type Registration = {
  id: number
  user_id: number
  extracurricular_id: number
  status: 'pending' | 'rejected' | 'accepted'
  created_at: string
  updated_at: string
  student?: { id: number; name: string; email?: string; profile?: Profile | null } | null
  extracurricular?: Extracurricular | null
  [key: string]: unknown
}

export type ExtracurricularMediaItem = {
  id: number
  extracurricular_id: number
  image: string
  [key: string]: unknown
}

export type Extracurricular = {
  id: number
  name: string
  description?: string
  schedule_info?: string | null
  media?: ExtracurricularMediaItem[]
  [key: string]: unknown
}

export type ScheduleDay = 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday' | 'sunday'

export type Schedule = {
  id: number
  extracurricular_id: number
  title: string
  day: ScheduleDay
  date: string | null
  start_time: string
  end_time: string
  extracurricular?: Extracurricular | null
  [key: string]: unknown
}

export type AttendanceStatus = 'alpha' | 'present' | 'sick' | 'permission'

export type Attendance = {
  id: number
  registration_id: number
  schedule_id: number
  status: AttendanceStatus
  created_at: string
  schedule?: Schedule | null
  registration?: Registration | null
  [key: string]: unknown
}

export type ExtracurricularMentor = {
  id: number
  user_id: number
  extracurricular_id: number
  created_at: string
  updated_at: string
  users?: { id: number; name: string; email: string } | null
  extracurriculars?: Extracurricular | null
  [key: string]: unknown
}

