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
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      assessment_questions: {
        Row: {
          bucket_id: number | null
          category: string
          display_order: number
          id: number
          question_text: string
          status: string
        }
        Insert: {
          bucket_id?: number | null
          category: string
          display_order?: number
          id?: number
          question_text: string
          status?: string
        }
        Update: {
          bucket_id?: number | null
          category?: string
          display_order?: number
          id?: number
          question_text?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "assessment_questions_bucket_id_fkey"
            columns: ["bucket_id"]
            isOneToOne: false
            referencedRelation: "interest_buckets"
            referencedColumns: ["id"]
          },
        ]
      }
      assessment_responses: {
        Row: {
          answer: string
          auth_user_id: string | null
          created_at: string
          id: number
          question_id: number
          user_id: number
        }
        Insert: {
          answer: string
          auth_user_id?: string | null
          created_at?: string
          id?: number
          question_id: number
          user_id: number
        }
        Update: {
          answer?: string
          auth_user_id?: string | null
          created_at?: string
          id?: number
          question_id?: number
          user_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "assessment_responses_question_id_fkey"
            columns: ["question_id"]
            isOneToOne: false
            referencedRelation: "assessment_questions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "assessment_responses_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      career_bucket_weights: {
        Row: {
          bucket_id: number
          career_id: number
          id: number
          weight: number
        }
        Insert: {
          bucket_id: number
          career_id: number
          id?: number
          weight?: number
        }
        Update: {
          bucket_id?: number
          career_id?: number
          id?: number
          weight?: number
        }
        Relationships: [
          {
            foreignKeyName: "career_bucket_weights_bucket_id_fkey"
            columns: ["bucket_id"]
            isOneToOne: false
            referencedRelation: "interest_buckets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "career_bucket_weights_career_id_fkey"
            columns: ["career_id"]
            isOneToOne: false
            referencedRelation: "careers"
            referencedColumns: ["id"]
          },
        ]
      }
      career_resources: {
        Row: {
          career_id: number
          id: number
          level: string | null
          title: string
          type: string | null
          url: string | null
        }
        Insert: {
          career_id: number
          id?: number
          level?: string | null
          title: string
          type?: string | null
          url?: string | null
        }
        Update: {
          career_id?: number
          id?: number
          level?: string | null
          title?: string
          type?: string | null
          url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "career_resources_career_id_fkey"
            columns: ["career_id"]
            isOneToOne: false
            referencedRelation: "careers"
            referencedColumns: ["id"]
          },
        ]
      }
      career_roadmaps: {
        Row: {
          career_id: number
          description: string | null
          duration: string | null
          id: number
          level: string
          step_order: number
          title: string
        }
        Insert: {
          career_id: number
          description?: string | null
          duration?: string | null
          id?: number
          level: string
          step_order: number
          title: string
        }
        Update: {
          career_id?: number
          description?: string | null
          duration?: string | null
          id?: number
          level?: string
          step_order?: number
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "career_roadmaps_career_id_fkey"
            columns: ["career_id"]
            isOneToOne: false
            referencedRelation: "careers"
            referencedColumns: ["id"]
          },
        ]
      }
      careers: {
        Row: {
          category: string | null
          description: string | null
          id: number
          status: string
          title: string
        }
        Insert: {
          category?: string | null
          description?: string | null
          id?: number
          status?: string
          title: string
        }
        Update: {
          category?: string | null
          description?: string | null
          id?: number
          status?: string
          title?: string
        }
        Relationships: []
      }
      interest_buckets: {
        Row: {
          description: string | null
          id: number
          name: string
        }
        Insert: {
          description?: string | null
          id?: number
          name: string
        }
        Update: {
          description?: string | null
          id?: number
          name?: string
        }
        Relationships: []
      }
      learning_paths: {
        Row: {
          career_id: number
          description: string | null
          duration_months: number | null
          id: number
          path_name: string
          resources: string | null
          sequence_number: number
          skills: string | null
        }
        Insert: {
          career_id: number
          description?: string | null
          duration_months?: number | null
          id?: never
          path_name: string
          resources?: string | null
          sequence_number?: number
          skills?: string | null
        }
        Update: {
          career_id?: number
          description?: string | null
          duration_months?: number | null
          id?: never
          path_name?: string
          resources?: string | null
          sequence_number?: number
          skills?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "learning_paths_career_id_fkey"
            columns: ["career_id"]
            isOneToOne: false
            referencedRelation: "careers"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          bio: string | null
          class_or_year: string | null
          created_at: string
          education: string | null
          email: string
          full_name: string
          id: string
          interests: string | null
          phone: string | null
          stream: string | null
          updated_at: string
        }
        Insert: {
          bio?: string | null
          class_or_year?: string | null
          created_at?: string
          education?: string | null
          email?: string
          full_name?: string
          id: string
          interests?: string | null
          phone?: string | null
          stream?: string | null
          updated_at?: string
        }
        Update: {
          bio?: string | null
          class_or_year?: string | null
          created_at?: string
          education?: string | null
          email?: string
          full_name?: string
          id?: string
          interests?: string | null
          phone?: string | null
          stream?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      question_options: {
        Row: {
          id: number
          option_text: string
          option_value: number
          question_id: number
          sequence_number: number
        }
        Insert: {
          id?: never
          option_text: string
          option_value?: number
          question_id: number
          sequence_number?: number
        }
        Update: {
          id?: never
          option_text?: string
          option_value?: number
          question_id?: number
          sequence_number?: number
        }
        Relationships: [
          {
            foreignKeyName: "question_options_question_id_fkey"
            columns: ["question_id"]
            isOneToOne: false
            referencedRelation: "assessment_questions"
            referencedColumns: ["id"]
          },
        ]
      }
      recommendations: {
        Row: {
          auth_user_id: string | null
          career_id: number
          created_at: string
          explanation: string | null
          id: number
          is_primary: boolean
          match_score: number
          user_id: number
        }
        Insert: {
          auth_user_id?: string | null
          career_id: number
          created_at?: string
          explanation?: string | null
          id?: number
          is_primary?: boolean
          match_score: number
          user_id: number
        }
        Update: {
          auth_user_id?: string | null
          career_id?: number
          created_at?: string
          explanation?: string | null
          id?: number
          is_primary?: boolean
          match_score?: number
          user_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "recommendations_career_id_fkey"
            columns: ["career_id"]
            isOneToOne: false
            referencedRelation: "careers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "recommendations_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      users: {
        Row: {
          created_at: string
          email: string
          full_name: string
          id: number
          password_hash: string
          role: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          email: string
          full_name: string
          id?: number
          password_hash: string
          role?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          email?: string
          full_name?: string
          id?: number
          password_hash?: string
          role?: string
          updated_at?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "user"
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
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
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "user"],
    },
  },
} as const
