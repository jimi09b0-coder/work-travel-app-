export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.18"
  }
  public: {
    Tables: {
      applications: {
        Row: {
          availability: string | null
          cover_letter: string
          created_at: string
          cv_name: string | null
          cv_path: string | null
          id: number
          job_id: number
          phone: string | null
          profile_snapshot: NonNullable<Json>
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          availability?: string | null
          cover_letter: string
          created_at?: string
          cv_name?: string | null
          cv_path?: string | null
          id?: number
          job_id: number
          phone?: string | null
          profile_snapshot?: NonNullable<Json>
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          availability?: string | null
          cover_letter?: string
          created_at?: string
          cv_name?: string | null
          cv_path?: string | null
          id?: number
          job_id?: number
          phone?: string | null
          profile_snapshot?: NonNullable<Json>
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "applications_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "jobs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "applications_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      company_messages: {
        Row: {
          body: string
          created_at: string
          id: number
          read_at: string | null
          recipient_id: string
          sender_id: string
        }
        ComputedFields: never
        Insert: {
          body: string
          created_at?: string
          id?: number
          read_at?: string | null
          recipient_id: string
          sender_id: string
        }
        Update: {
          body?: string
          created_at?: string
          id?: number
          read_at?: string | null
          recipient_id?: string
          sender_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "company_messages_recipient_id_fkey"
            columns: ["recipient_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "company_messages_sender_id_fkey"
            columns: ["sender_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      company_public_profiles: {
        Row: {
          company_city: string | null
          company_country: string | null
          company_description: string | null
          company_email: string | null
          company_logo_url: string | null
          company_name: string | null
          company_phone: string | null
          company_website: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          company_city?: string | null
          company_country?: string | null
          company_description?: string | null
          company_email?: string | null
          company_logo_url?: string | null
          company_name?: string | null
          company_phone?: string | null
          company_website?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          company_city?: string | null
          company_country?: string | null
          company_description?: string | null
          company_email?: string | null
          company_logo_url?: string | null
          company_name?: string | null
          company_phone?: string | null
          company_website?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "company_public_profiles_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      employer_requests: {
        Row: {
          company_name: string
          contact_phone: string
          created_at: string
          id: number
          message: string
          reviewed_at: string | null
          status: string
          user_id: string
          website: string
        }
        ComputedFields: never
        Insert: {
          company_name: string
          contact_phone?: string
          created_at?: string
          id?: number
          message?: string
          reviewed_at?: string | null
          status?: string
          user_id: string
          website?: string
        }
        Update: {
          company_name?: string
          contact_phone?: string
          created_at?: string
          id?: number
          message?: string
          reviewed_at?: string | null
          status?: string
          user_id?: string
          website?: string
        }
        Relationships: [
          {
            foreignKeyName: "employer_requests_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      job_feed_cache: {
        Row: {
          fetched_at: string
          payload: NonNullable<Json>
          provider: string
        }
        ComputedFields: never
        Insert: {
          fetched_at?: string
          payload: NonNullable<Json>
          provider: string
        }
        Update: {
          fetched_at?: string
          payload?: NonNullable<Json>
          provider?: string
        }
        Relationships: []
      }
      jobs: {
        Row: {
          city: string
          contract: string
          country: string
          country_code: string | null
          created_at: string
          description: string
          employer_id: string | null
          id: number
          is_active: boolean
          remote_type: string
          requirements: string
          salary_currency: string | null
          salary_max: number | null
          salary_min: number | null
          title: string
          type: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          city: string
          contract: string
          country: string
          country_code?: string | null
          created_at?: string
          description: string
          employer_id?: string | null
          id?: number
          is_active?: boolean
          remote_type?: string
          requirements: string
          salary_currency?: string | null
          salary_max?: number | null
          salary_min?: number | null
          title: string
          type: string
          updated_at?: string
        }
        Update: {
          city?: string
          contract?: string
          country?: string
          country_code?: string | null
          created_at?: string
          description?: string
          employer_id?: string | null
          id?: number
          is_active?: boolean
          remote_type?: string
          requirements?: string
          salary_currency?: string | null
          salary_max?: number | null
          salary_min?: number | null
          title?: string
          type?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "jobs_employer_id_fkey"
            columns: ["employer_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      notifications: {
        Row: {
          application_id: number | null
          created_at: string
          id: number
          is_read: boolean
          message: string
          title: string
          type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          application_id?: number | null
          created_at?: string
          id?: number
          is_read?: boolean
          message: string
          title: string
          type?: string
          user_id: string
        }
        Update: {
          application_id?: number | null
          created_at?: string
          id?: number
          is_read?: boolean
          message?: string
          title?: string
          type?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "notifications_application_id_fkey"
            columns: ["application_id"]
            isOneToOne: false
            referencedRelation: "applications"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notifications_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          bio: string | null
          company_city: string | null
          company_country: string | null
          company_description: string | null
          company_email: string | null
          company_logo_url: string | null
          company_name: string | null
          company_phone: string | null
          company_website: string | null
          created_at: string
          cv_path: string | null
          education: string | null
          experience: string | null
          full_name: string | null
          headline: string | null
          id: string
          is_admin: boolean
          languages: string[]
          phone: string | null
          role: string
          skills: string[]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          bio?: string | null
          company_city?: string | null
          company_country?: string | null
          company_description?: string | null
          company_email?: string | null
          company_logo_url?: string | null
          company_name?: string | null
          company_phone?: string | null
          company_website?: string | null
          created_at?: string
          cv_path?: string | null
          education?: string | null
          experience?: string | null
          full_name?: string | null
          headline?: string | null
          id: string
          is_admin?: boolean
          languages?: string[]
          phone?: string | null
          role?: string
          skills?: string[]
          updated_at?: string
        }
        Update: {
          bio?: string | null
          company_city?: string | null
          company_country?: string | null
          company_description?: string | null
          company_email?: string | null
          company_logo_url?: string | null
          company_name?: string | null
          company_phone?: string | null
          company_website?: string | null
          created_at?: string
          cv_path?: string | null
          education?: string | null
          experience?: string | null
          full_name?: string | null
          headline?: string | null
          id?: string
          is_admin?: boolean
          languages?: string[]
          phone?: string | null
          role?: string
          skills?: string[]
          updated_at?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      get_company_public_profile: {
        Args: { company_user_id: string }
        Returns: {
          company_city: string
          company_country: string
          company_description: string
          company_email: string
          company_logo_url: string
          company_name: string
          company_phone: string
          company_website: string
          user_id: string
        }[]
      }
      review_employer_request: {
        Args: { request_id: number; review_status: string }
        Returns: boolean
      }
      update_company_profile: {
        Args: {
          p_company_city: string
          p_company_country: string
          p_company_description: string
          p_company_email: string
          p_company_logo_url: string
          p_company_name: string
          p_company_phone: string
          p_company_website: string
        }
        Returns: boolean
      }
      update_own_cv_path: { Args: { p_cv_path: string }; Returns: boolean }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
