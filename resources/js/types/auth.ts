export type User = {
  id: number
  name: string
  email: string
  email_verified_at: string | null
  role: 'student' | 'mentor' | 'admin'
  created_at: string
  updated_at: string
  profile?: Profile | null
  [key: string]: unknown
}

export type ProfileGrade = 'X' | 'XI' | 'XII'

export type ProfileMajor = 'PPLG' | 'DKV' | 'KCS' | 'Kuliner' | 'Perhotelan' | 'Busana'

export type Profile = {
  id: number
  user_id: number
  avatar: string | null
  fullname: string
  bio: string | null
  grade: ProfileGrade | null
  major: ProfileMajor | null
  birthday: Date
  phone_number: number
  created_at: string
  updated_at: string
  [key: string]: unknown
}

export type Auth = {
  user: User
  profile?: Profile
}
