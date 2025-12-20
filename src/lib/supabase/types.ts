// Database types - Update this based on your actual schema

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      bookings: {
        Row: {
          id: string
          created_at: string
          name: string
          phone: string
          email: string | null
          location: string
          preferred_time: string
          message: string | null
          status: 'pending' | 'confirmed' | 'cancelled'
        }
        Insert: {
          id?: string
          created_at?: string
          name: string
          phone: string
          email?: string | null
          location: string
          preferred_time: string
          message?: string | null
          status?: 'pending' | 'confirmed' | 'cancelled'
        }
        Update: {
          id?: string
          created_at?: string
          name?: string
          phone?: string
          email?: string | null
          location?: string
          preferred_time?: string
          message?: string | null
          status?: 'pending' | 'confirmed' | 'cancelled'
        }
      }
      contact_inquiries: {
        Row: {
          id: string
          created_at: string
          name: string
          email: string
          phone: string | null
          message: string
          status: 'new' | 'contacted' | 'resolved'
        }
        Insert: {
          id?: string
          created_at?: string
          name: string
          email: string
          phone?: string | null
          message: string
          status?: 'new' | 'contacted' | 'resolved'
        }
        Update: {
          id?: string
          created_at?: string
          name?: string
          email?: string
          phone?: string | null
          message?: string
          status?: 'new' | 'contacted' | 'resolved'
        }
      }
    }
    Views: {}
    Functions: {}
    Enums: {}
  }
}
