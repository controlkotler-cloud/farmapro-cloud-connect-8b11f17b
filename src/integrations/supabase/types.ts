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
    PostgrestVersion: "14.4"
  }
  public: {
    Tables: {
      achievements: {
        Row: {
          category: string
          created_at: string
          description: string | null
          icon: string
          id: string
          name: string
          points: number
          requirement_type: string | null
          requirement_value: number | null
        }
        ComputedFields: never
        Insert: {
          category?: string
          created_at?: string
          description?: string | null
          icon?: string
          id?: string
          name: string
          points?: number
          requirement_type?: string | null
          requirement_value?: number | null
        }
        Update: {
          category?: string
          created_at?: string
          description?: string | null
          icon?: string
          id?: string
          name?: string
          points?: number
          requirement_type?: string | null
          requirement_value?: number | null
        }
        Relationships: []
      }
      activity_log: {
        Row: {
          action: string
          created_at: string
          entity_id: string | null
          entity_type: string | null
          id: string
          metadata: Json | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          created_at?: string
          entity_id?: string | null
          entity_type?: string | null
          id?: string
          metadata?: Json | null
          user_id?: string | null
        }
        Update: {
          action?: string
          created_at?: string
          entity_id?: string | null
          entity_type?: string | null
          id?: string
          metadata?: Json | null
          user_id?: string | null
        }
        Relationships: []
      }
      admin_users: {
        Row: {
          created_at: string | null
          email: string
          id: string
          role: string
          updated_at: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          email: string
          id?: string
          role?: string
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          email?: string
          id?: string
          role?: string
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      ai_chat_usage: {
        Row: {
          created_at: string
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          user_id?: string
        }
        Relationships: []
      }
      ai_creative_generations: {
        Row: {
          brief: string | null
          content_type: string
          created_at: string
          id: string
          output: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          brief?: string | null
          content_type: string
          created_at?: string
          id?: string
          output: string
          user_id: string
        }
        Update: {
          brief?: string | null
          content_type?: string
          created_at?: string
          id?: string
          output?: string
          user_id?: string
        }
        Relationships: []
      }
      ai_creative_usage: {
        Row: {
          content_type: string
          created_at: string
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content_type: string
          created_at?: string
          id?: string
          user_id: string
        }
        Update: {
          content_type?: string
          created_at?: string
          id?: string
          user_id?: string
        }
        Relationships: []
      }
      ai_image_credit_grants: {
        Row: {
          created_at: string
          credits: number
          ref: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          credits: number
          ref: string
          user_id: string
        }
        Update: {
          created_at?: string
          credits?: number
          ref?: string
          user_id?: string
        }
        Relationships: []
      }
      ai_image_credits: {
        Row: {
          balance: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          balance?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          balance?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      ai_image_usage: {
        Row: {
          period: string
          updated_at: string
          used: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          period: string
          updated_at?: string
          used?: number
          user_id: string
        }
        Update: {
          period?: string
          updated_at?: string
          used?: number
          user_id?: string
        }
        Relationships: []
      }
      ai_text_usage: {
        Row: {
          period: string
          updated_at: string
          used: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          period: string
          updated_at?: string
          used?: number
          user_id: string
        }
        Update: {
          period?: string
          updated_at?: string
          used?: number
          user_id?: string
        }
        Relationships: []
      }
      badges: {
        Row: {
          category: string
          created_at: string
          description: string | null
          icon: string
          id: string
          is_active: boolean
          name: string
          requirement_type: string
          requirement_value: number
        }
        ComputedFields: never
        Insert: {
          category?: string
          created_at?: string
          description?: string | null
          icon?: string
          id?: string
          is_active?: boolean
          name: string
          requirement_type?: string
          requirement_value?: number
        }
        Update: {
          category?: string
          created_at?: string
          description?: string | null
          icon?: string
          id?: string
          is_active?: boolean
          name?: string
          requirement_type?: string
          requirement_value?: number
        }
        Relationships: []
      }
      challenges: {
        Row: {
          created_at: string
          description: string | null
          end_date: string | null
          familia: string | null
          id: string
          is_active: boolean
          is_weekly: boolean
          max_completions: number | null
          name: string | null
          nivel: number | null
          points: number
          points_reward: number | null
          start_date: string | null
          target_count: number | null
          title: string
          type: Database["public"]["Enums"]["challenge_type"]
          xp_reward: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          end_date?: string | null
          familia?: string | null
          id?: string
          is_active?: boolean
          is_weekly?: boolean
          max_completions?: number | null
          name?: string | null
          nivel?: number | null
          points?: number
          points_reward?: number | null
          start_date?: string | null
          target_count?: number | null
          title: string
          type?: Database["public"]["Enums"]["challenge_type"]
          xp_reward?: number
        }
        Update: {
          created_at?: string
          description?: string | null
          end_date?: string | null
          familia?: string | null
          id?: string
          is_active?: boolean
          is_weekly?: boolean
          max_completions?: number | null
          name?: string | null
          nivel?: number | null
          points?: number
          points_reward?: number | null
          start_date?: string | null
          target_count?: number | null
          title?: string
          type?: Database["public"]["Enums"]["challenge_type"]
          xp_reward?: number
        }
        Relationships: []
      }
      coaching_reservas: {
        Row: {
          acceso_reserva_url: string | null
          aviso_grupo_enviado_at: string | null
          aviso_resto_enviado_at: string | null
          aviso_salida_enviado: boolean
          created_at: string
          email: string
          estado: string
          farmacia: string | null
          fecha_senal: string | null
          fechas_sesiones: Json | null
          grupo_id: string | null
          id: string
          importe_pagado: number | null
          modalidad: string
          nombre: string | null
          notas: string | null
          provincia: string | null
          senal_pagada: boolean
          stripe_customer_id: string | null
          stripe_session_id: string | null
          telefono: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          acceso_reserva_url?: string | null
          aviso_grupo_enviado_at?: string | null
          aviso_resto_enviado_at?: string | null
          aviso_salida_enviado?: boolean
          created_at?: string
          email: string
          estado?: string
          farmacia?: string | null
          fecha_senal?: string | null
          fechas_sesiones?: Json | null
          grupo_id?: string | null
          id?: string
          importe_pagado?: number | null
          modalidad: string
          nombre?: string | null
          notas?: string | null
          provincia?: string | null
          senal_pagada?: boolean
          stripe_customer_id?: string | null
          stripe_session_id?: string | null
          telefono?: string | null
          updated_at?: string
        }
        Update: {
          acceso_reserva_url?: string | null
          aviso_grupo_enviado_at?: string | null
          aviso_resto_enviado_at?: string | null
          aviso_salida_enviado?: boolean
          created_at?: string
          email?: string
          estado?: string
          farmacia?: string | null
          fecha_senal?: string | null
          fechas_sesiones?: Json | null
          grupo_id?: string | null
          id?: string
          importe_pagado?: number | null
          modalidad?: string
          nombre?: string | null
          notas?: string | null
          provincia?: string | null
          senal_pagada?: boolean
          stripe_customer_id?: string | null
          stripe_session_id?: string | null
          telefono?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      consent_ledger: {
        Row: {
          accepted_at: string
          created_at: string
          email: string
          id: string
          ip: unknown
          source: string
          texto_version: string
          tipo: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          accepted_at?: string
          created_at?: string
          email: string
          id?: string
          ip?: unknown
          source: string
          texto_version: string
          tipo: string
          user_id?: string | null
        }
        Update: {
          accepted_at?: string
          created_at?: string
          email?: string
          id?: string
          ip?: unknown
          source?: string
          texto_version?: string
          tipo?: string
          user_id?: string | null
        }
        Relationships: []
      }
      course_enrollments: {
        Row: {
          completed_at: string | null
          completed_lessons: string[] | null
          course_id: string
          enrolled_at: string
          id: string
          is_completed: boolean
          progress: number
          started_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          completed_lessons?: string[] | null
          course_id: string
          enrolled_at?: string
          id?: string
          is_completed?: boolean
          progress?: number
          started_at?: string | null
          user_id: string
        }
        Update: {
          completed_at?: string | null
          completed_lessons?: string[] | null
          course_id?: string
          enrolled_at?: string
          id?: string
          is_completed?: boolean
          progress?: number
          started_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "course_enrollments_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "course_enrollments_user_id_profiles_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "course_enrollments_user_id_profiles_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles_public"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "course_enrollments_user_id_profiles_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "v_cohorte_portal"
            referencedColumns: ["id"]
          },
        ]
      }
      course_generation_control: {
        Row: {
          created_at: string | null
          current_topic_index: number | null
          cycle_complete: boolean | null
          id: string
          last_updated: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          current_topic_index?: number | null
          cycle_complete?: boolean | null
          id?: string
          last_updated?: string | null
        }
        Update: {
          created_at?: string | null
          current_topic_index?: number | null
          cycle_complete?: boolean | null
          id?: string
          last_updated?: string | null
        }
        Relationships: []
      }
      course_lessons: {
        Row: {
          content: string | null
          created_at: string
          duration_minutes: number
          id: string
          is_free: boolean
          module_id: string
          order_index: number
          title: string
          video_url: string | null
        }
        ComputedFields: never
        Insert: {
          content?: string | null
          created_at?: string
          duration_minutes?: number
          id?: string
          is_free?: boolean
          module_id: string
          order_index?: number
          title: string
          video_url?: string | null
        }
        Update: {
          content?: string | null
          created_at?: string
          duration_minutes?: number
          id?: string
          is_free?: boolean
          module_id?: string
          order_index?: number
          title?: string
          video_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "course_lessons_module_id_fkey"
            columns: ["module_id"]
            isOneToOne: false
            referencedRelation: "course_modules"
            referencedColumns: ["id"]
          },
        ]
      }
      course_modules: {
        Row: {
          course_id: string
          created_at: string
          description: string | null
          id: string
          order_index: number
          title: string
        }
        ComputedFields: never
        Insert: {
          course_id: string
          created_at?: string
          description?: string | null
          id?: string
          order_index?: number
          title: string
        }
        Update: {
          course_id?: string
          created_at?: string
          description?: string | null
          id?: string
          order_index?: number
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "course_modules_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
        ]
      }
      course_quizzes: {
        Row: {
          course_id: string
          created_at: string
          description: string | null
          id: string
          is_active: boolean | null
          is_published: boolean
          max_attempts: number | null
          order_index: number
          passing_score: number
          time_limit_minutes: number | null
          title: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          course_id: string
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean | null
          is_published?: boolean
          max_attempts?: number | null
          order_index?: number
          passing_score?: number
          time_limit_minutes?: number | null
          title: string
          updated_at?: string | null
        }
        Update: {
          course_id?: string
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean | null
          is_published?: boolean
          max_attempts?: number | null
          order_index?: number
          passing_score?: number
          time_limit_minutes?: number | null
          title?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "course_quizzes_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
        ]
      }
      courses: {
        Row: {
          category: Database["public"]["Enums"]["course_category"]
          content: string | null
          course_modules: Json | null
          cover_concept: string | null
          cover_icon: string | null
          created_at: string
          description: string | null
          difficulty: string
          duration_hours: number
          duration_minutes: number
          featured_image_url: string | null
          id: string
          instructor: string
          is_featured: boolean
          is_premium: boolean
          is_published: boolean
          order_index: number
          rating: number
          slug: string
          students_count: number
          thumbnail_url: string | null
          title: string
          total_lessons: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category?: Database["public"]["Enums"]["course_category"]
          content?: string | null
          course_modules?: Json | null
          cover_concept?: string | null
          cover_icon?: string | null
          created_at?: string
          description?: string | null
          difficulty?: string
          duration_hours?: number
          duration_minutes?: number
          featured_image_url?: string | null
          id?: string
          instructor?: string
          is_featured?: boolean
          is_premium?: boolean
          is_published?: boolean
          order_index?: number
          rating?: number
          slug: string
          students_count?: number
          thumbnail_url?: string | null
          title: string
          total_lessons?: number
          updated_at?: string
        }
        Update: {
          category?: Database["public"]["Enums"]["course_category"]
          content?: string | null
          course_modules?: Json | null
          cover_concept?: string | null
          cover_icon?: string | null
          created_at?: string
          description?: string | null
          difficulty?: string
          duration_hours?: number
          duration_minutes?: number
          featured_image_url?: string | null
          id?: string
          instructor?: string
          is_featured?: boolean
          is_premium?: boolean
          is_published?: boolean
          order_index?: number
          rating?: number
          slug?: string
          students_count?: number
          thumbnail_url?: string | null
          title?: string
          total_lessons?: number
          updated_at?: string
        }
        Relationships: []
      }
      email_send_log: {
        Row: {
          created_at: string
          error_message: string | null
          id: string
          message_id: string | null
          metadata: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        Update: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email?: string
          status?: string
          template_name?: string
        }
        Relationships: []
      }
      email_send_state: {
        Row: {
          auth_email_ttl_minutes: number
          batch_size: number
          id: number
          retry_after_until: string | null
          send_delay_ms: number
          transactional_email_ttl_minutes: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Update: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Relationships: []
      }
      email_unsubscribe_tokens: {
        Row: {
          created_at: string
          email: string
          id: string
          token: string
          used_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          token: string
          used_at?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          token?: string
          used_at?: string | null
        }
        Relationships: []
      }
      event_registrations: {
        Row: {
          event_id: string
          id: string
          registered_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          event_id: string
          id?: string
          registered_at?: string
          user_id: string
        }
        Update: {
          event_id?: string
          id?: string
          registered_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "event_registrations_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
        ]
      }
      events: {
        Row: {
          created_at: string
          description: string | null
          end_date: string | null
          event_type: string
          id: string
          image_url: string | null
          is_featured: boolean | null
          is_online: boolean
          is_premium: boolean
          is_published: boolean
          location: string | null
          max_attendees: number | null
          meeting_url: string | null
          registration_url: string | null
          start_date: string
          thumbnail_url: string | null
          title: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          end_date?: string | null
          event_type?: string
          id?: string
          image_url?: string | null
          is_featured?: boolean | null
          is_online?: boolean
          is_premium?: boolean
          is_published?: boolean
          location?: string | null
          max_attendees?: number | null
          meeting_url?: string | null
          registration_url?: string | null
          start_date: string
          thumbnail_url?: string | null
          title: string
        }
        Update: {
          created_at?: string
          description?: string | null
          end_date?: string | null
          event_type?: string
          id?: string
          image_url?: string | null
          is_featured?: boolean | null
          is_online?: boolean
          is_premium?: boolean
          is_published?: boolean
          location?: string | null
          max_attendees?: number | null
          meeting_url?: string | null
          registration_url?: string | null
          start_date?: string
          thumbnail_url?: string | null
          title?: string
        }
        Relationships: []
      }
      forum_categories: {
        Row: {
          color: string
          created_at: string
          description: string | null
          icon: string
          id: string
          is_active: boolean
          is_premium: boolean
          name: string
          order_index: number
          slug: string
        }
        ComputedFields: never
        Insert: {
          color?: string
          created_at?: string
          description?: string | null
          icon?: string
          id?: string
          is_active?: boolean
          is_premium?: boolean
          name: string
          order_index?: number
          slug: string
        }
        Update: {
          color?: string
          created_at?: string
          description?: string | null
          icon?: string
          id?: string
          is_active?: boolean
          is_premium?: boolean
          name?: string
          order_index?: number
          slug?: string
        }
        Relationships: []
      }
      forum_replies: {
        Row: {
          author_display_name: string | null
          author_id: string
          content: string
          created_at: string
          id: string
          is_solution: boolean
          likes_count: number
          name_display_choice: string | null
          parent_id: string | null
          parent_reply_id: string | null
          thread_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          author_display_name?: string | null
          author_id: string
          content: string
          created_at?: string
          id?: string
          is_solution?: boolean
          likes_count?: number
          name_display_choice?: string | null
          parent_id?: string | null
          parent_reply_id?: string | null
          thread_id: string
          updated_at?: string
        }
        Update: {
          author_display_name?: string | null
          author_id?: string
          content?: string
          created_at?: string
          id?: string
          is_solution?: boolean
          likes_count?: number
          name_display_choice?: string | null
          parent_id?: string | null
          parent_reply_id?: string | null
          thread_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "forum_replies_author_id_profiles_fkey"
            columns: ["author_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "forum_replies_author_id_profiles_fkey"
            columns: ["author_id"]
            isOneToOne: false
            referencedRelation: "profiles_public"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "forum_replies_author_id_profiles_fkey"
            columns: ["author_id"]
            isOneToOne: false
            referencedRelation: "v_cohorte_portal"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "forum_replies_thread_id_fkey"
            columns: ["thread_id"]
            isOneToOne: false
            referencedRelation: "forum_threads"
            referencedColumns: ["id"]
          },
        ]
      }
      forum_reply_likes: {
        Row: {
          created_at: string
          id: string
          reply_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          reply_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          reply_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "forum_reply_likes_reply_id_fkey"
            columns: ["reply_id"]
            isOneToOne: false
            referencedRelation: "forum_replies"
            referencedColumns: ["id"]
          },
        ]
      }
      forum_threads: {
        Row: {
          author_display_name: string | null
          author_id: string
          category_id: string
          content: string
          created_at: string
          id: string
          is_locked: boolean
          is_pinned: boolean
          last_reply_at: string | null
          name_display_choice: string | null
          replies_count: number
          title: string
          updated_at: string
          views_count: number
        }
        ComputedFields: never
        Insert: {
          author_display_name?: string | null
          author_id: string
          category_id: string
          content: string
          created_at?: string
          id?: string
          is_locked?: boolean
          is_pinned?: boolean
          last_reply_at?: string | null
          name_display_choice?: string | null
          replies_count?: number
          title: string
          updated_at?: string
          views_count?: number
        }
        Update: {
          author_display_name?: string | null
          author_id?: string
          category_id?: string
          content?: string
          created_at?: string
          id?: string
          is_locked?: boolean
          is_pinned?: boolean
          last_reply_at?: string | null
          name_display_choice?: string | null
          replies_count?: number
          title?: string
          updated_at?: string
          views_count?: number
        }
        Relationships: [
          {
            foreignKeyName: "forum_threads_author_id_profiles_fkey"
            columns: ["author_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "forum_threads_author_id_profiles_fkey"
            columns: ["author_id"]
            isOneToOne: false
            referencedRelation: "profiles_public"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "forum_threads_author_id_profiles_fkey"
            columns: ["author_id"]
            isOneToOne: false
            referencedRelation: "v_cohorte_portal"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "forum_threads_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "forum_categories"
            referencedColumns: ["id"]
          },
        ]
      }
      generated_courses_log: {
        Row: {
          category: string | null
          course_id: string | null
          generated_at: string | null
          id: string
          status: string | null
          topic: string | null
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          course_id?: string | null
          generated_at?: string | null
          id?: string
          status?: string | null
          topic?: string | null
        }
        Update: {
          category?: string | null
          course_id?: string | null
          generated_at?: string | null
          id?: string
          status?: string | null
          topic?: string | null
        }
        Relationships: []
      }
      generated_images: {
        Row: {
          created_at: string
          id: string
          image_url: string
          prompt: string
          revised_prompt: string | null
          storage_path: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          image_url: string
          prompt: string
          revised_prompt?: string | null
          storage_path: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          image_url?: string
          prompt?: string
          revised_prompt?: string | null
          storage_path?: string
          user_id?: string
        }
        Relationships: []
      }
      generated_resources_log: {
        Row: {
          category: string | null
          generated_at: string | null
          id: string
          resource_id: string | null
          status: string | null
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          generated_at?: string | null
          id?: string
          resource_id?: string | null
          status?: string | null
        }
        Update: {
          category?: string | null
          generated_at?: string | null
          id?: string
          resource_id?: string | null
          status?: string | null
        }
        Relationships: []
      }
      iafarma_perfil_busquedas: {
        Row: {
          coste_estimado: number
          created_at: string
          fuentes: string[]
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          coste_estimado?: number
          created_at?: string
          fuentes?: string[]
          id?: string
          user_id: string
        }
        Update: {
          coste_estimado?: number
          created_at?: string
          fuentes?: string[]
          id?: string
          user_id?: string
        }
        Relationships: []
      }
      job_applications: {
        Row: {
          applicant_email: string | null
          applicant_id: string | null
          applicant_name: string | null
          applied_at: string | null
          consent_given: boolean | null
          cover_letter: string | null
          created_at: string
          id: string
          job_id: string
          resume_url: string | null
          status: string
          summary: string | null
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          applicant_email?: string | null
          applicant_id?: string | null
          applicant_name?: string | null
          applied_at?: string | null
          consent_given?: boolean | null
          cover_letter?: string | null
          created_at?: string
          id?: string
          job_id: string
          resume_url?: string | null
          status?: string
          summary?: string | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          applicant_email?: string | null
          applicant_id?: string | null
          applicant_name?: string | null
          applied_at?: string | null
          consent_given?: boolean | null
          cover_letter?: string | null
          created_at?: string
          id?: string
          job_id?: string
          resume_url?: string | null
          status?: string
          summary?: string | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "job_applications_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "job_listings"
            referencedColumns: ["id"]
          },
        ]
      }
      job_conversations: {
        Row: {
          applicant_id: string
          applicant_unread: boolean | null
          created_at: string | null
          employer_id: string | null
          employer_unread: boolean | null
          id: string
          job_id: string
          last_message_at: string | null
        }
        ComputedFields: never
        Insert: {
          applicant_id: string
          applicant_unread?: boolean | null
          created_at?: string | null
          employer_id?: string | null
          employer_unread?: boolean | null
          id?: string
          job_id: string
          last_message_at?: string | null
        }
        Update: {
          applicant_id?: string
          applicant_unread?: boolean | null
          created_at?: string | null
          employer_id?: string | null
          employer_unread?: boolean | null
          id?: string
          job_id?: string
          last_message_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "job_conversations_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "job_listings"
            referencedColumns: ["id"]
          },
        ]
      }
      job_listings: {
        Row: {
          applications_count: number
          benefits: string | null
          company_name: string
          contact_email: string | null
          created_at: string
          description: string
          employer_id: string | null
          expires_at: string | null
          id: string
          is_active: boolean
          is_featured: boolean
          job_type: string
          location: string
          posted_by: string | null
          province: string | null
          requirements: string | null
          salary_range: string | null
          title: string
          updated_at: string
          views_count: number
        }
        ComputedFields: never
        Insert: {
          applications_count?: number
          benefits?: string | null
          company_name: string
          contact_email?: string | null
          created_at?: string
          description: string
          employer_id?: string | null
          expires_at?: string | null
          id?: string
          is_active?: boolean
          is_featured?: boolean
          job_type?: string
          location: string
          posted_by?: string | null
          province?: string | null
          requirements?: string | null
          salary_range?: string | null
          title: string
          updated_at?: string
          views_count?: number
        }
        Update: {
          applications_count?: number
          benefits?: string | null
          company_name?: string
          contact_email?: string | null
          created_at?: string
          description?: string
          employer_id?: string | null
          expires_at?: string | null
          id?: string
          is_active?: boolean
          is_featured?: boolean
          job_type?: string
          location?: string
          posted_by?: string | null
          province?: string | null
          requirements?: string | null
          salary_range?: string | null
          title?: string
          updated_at?: string
          views_count?: number
        }
        Relationships: []
      }
      job_listings_public: {
        Row: {
          applications_count: number | null
          benefits: string | null
          company_name: string
          created_at: string | null
          description: string
          expires_at: string | null
          id: string
          is_active: boolean | null
          is_featured: boolean | null
          job_type: string
          location: string
          province: string | null
          requirements: string | null
          salary_range: string | null
          title: string
          updated_at: string | null
          views_count: number | null
        }
        ComputedFields: never
        Insert: {
          applications_count?: number | null
          benefits?: string | null
          company_name: string
          created_at?: string | null
          description: string
          expires_at?: string | null
          id: string
          is_active?: boolean | null
          is_featured?: boolean | null
          job_type?: string
          location: string
          province?: string | null
          requirements?: string | null
          salary_range?: string | null
          title: string
          updated_at?: string | null
          views_count?: number | null
        }
        Update: {
          applications_count?: number | null
          benefits?: string | null
          company_name?: string
          created_at?: string | null
          description?: string
          expires_at?: string | null
          id?: string
          is_active?: boolean | null
          is_featured?: boolean | null
          job_type?: string
          location?: string
          province?: string | null
          requirements?: string | null
          salary_range?: string | null
          title?: string
          updated_at?: string | null
          views_count?: number | null
        }
        Relationships: []
      }
      job_messages: {
        Row: {
          body: string
          conversation_id: string
          created_at: string | null
          id: string
          is_read: boolean | null
          sender_id: string
        }
        ComputedFields: never
        Insert: {
          body: string
          conversation_id: string
          created_at?: string | null
          id?: string
          is_read?: boolean | null
          sender_id: string
        }
        Update: {
          body?: string
          conversation_id?: string
          created_at?: string | null
          id?: string
          is_read?: boolean | null
          sender_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "job_messages_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "job_conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      notifications: {
        Row: {
          created_at: string
          id: string
          is_read: boolean
          link: string | null
          message: string | null
          target_id: string | null
          target_url: string | null
          title: string
          type: Database["public"]["Enums"]["notification_type"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_read?: boolean
          link?: string | null
          message?: string | null
          target_id?: string | null
          target_url?: string | null
          title: string
          type?: Database["public"]["Enums"]["notification_type"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          is_read?: boolean
          link?: string | null
          message?: string | null
          target_id?: string | null
          target_url?: string | null
          title?: string
          type?: Database["public"]["Enums"]["notification_type"]
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "notifications_user_id_profiles_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notifications_user_id_profiles_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles_public"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notifications_user_id_profiles_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "v_cohorte_portal"
            referencedColumns: ["id"]
          },
        ]
      }
      pharmacy_listings: {
        Row: {
          address: string
          annual_revenue: number | null
          city: string
          contact_email: string | null
          created_at: string
          description: string | null
          email: string | null
          employees_count: number | null
          has_dermocosmetica: boolean
          has_lab: boolean
          has_optica: boolean
          id: string
          images_urls: string[] | null
          is_active: boolean
          is_verified: boolean
          latitude: number | null
          location: string | null
          logo_url: string | null
          longitude: number | null
          name: string
          opening_hours: Json | null
          owner_id: string | null
          phone: string | null
          photos: string[] | null
          postal_code: string | null
          price: number | null
          province: string | null
          seller_id: string | null
          services: string[] | null
          surface_area: number | null
          title: string | null
          updated_at: string
          views_count: number
          website: string | null
        }
        ComputedFields: never
        Insert: {
          address: string
          annual_revenue?: number | null
          city: string
          contact_email?: string | null
          created_at?: string
          description?: string | null
          email?: string | null
          employees_count?: number | null
          has_dermocosmetica?: boolean
          has_lab?: boolean
          has_optica?: boolean
          id?: string
          images_urls?: string[] | null
          is_active?: boolean
          is_verified?: boolean
          latitude?: number | null
          location?: string | null
          logo_url?: string | null
          longitude?: number | null
          name: string
          opening_hours?: Json | null
          owner_id?: string | null
          phone?: string | null
          photos?: string[] | null
          postal_code?: string | null
          price?: number | null
          province?: string | null
          seller_id?: string | null
          services?: string[] | null
          surface_area?: number | null
          title?: string | null
          updated_at?: string
          views_count?: number
          website?: string | null
        }
        Update: {
          address?: string
          annual_revenue?: number | null
          city?: string
          contact_email?: string | null
          created_at?: string
          description?: string | null
          email?: string | null
          employees_count?: number | null
          has_dermocosmetica?: boolean
          has_lab?: boolean
          has_optica?: boolean
          id?: string
          images_urls?: string[] | null
          is_active?: boolean
          is_verified?: boolean
          latitude?: number | null
          location?: string | null
          logo_url?: string | null
          longitude?: number | null
          name?: string
          opening_hours?: Json | null
          owner_id?: string | null
          phone?: string | null
          photos?: string[] | null
          postal_code?: string | null
          price?: number | null
          province?: string | null
          seller_id?: string | null
          services?: string[] | null
          surface_area?: number | null
          title?: string | null
          updated_at?: string
          views_count?: number
          website?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "pharmacy_listings_seller_id_profiles_fkey"
            columns: ["seller_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pharmacy_listings_seller_id_profiles_fkey"
            columns: ["seller_id"]
            isOneToOne: false
            referencedRelation: "profiles_public"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pharmacy_listings_seller_id_profiles_fkey"
            columns: ["seller_id"]
            isOneToOne: false
            referencedRelation: "v_cohorte_portal"
            referencedColumns: ["id"]
          },
        ]
      }
      pharmacy_listings_public: {
        Row: {
          created_at: string | null
          description: string
          id: string
          images_urls: string[] | null
          is_active: boolean | null
          location: string
          price: number | null
          surface_area: number | null
          title: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          description: string
          id: string
          images_urls?: string[] | null
          is_active?: boolean | null
          location: string
          price?: number | null
          surface_area?: number | null
          title: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          description?: string
          id?: string
          images_urls?: string[] | null
          is_active?: boolean | null
          location?: string
          price?: number | null
          surface_area?: number | null
          title?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      portal_email_log: {
        Row: {
          attempts: number
          created_at: string
          error: string | null
          id: string
          message_id: string | null
          meta: Json | null
          recipient: string
          status: string
          subject: string | null
          template: string
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          created_at?: string
          error?: string | null
          id?: string
          message_id?: string | null
          meta?: Json | null
          recipient: string
          status: string
          subject?: string | null
          template: string
        }
        Update: {
          attempts?: number
          created_at?: string
          error?: string | null
          id?: string
          message_id?: string | null
          meta?: Json | null
          recipient?: string
          status?: string
          subject?: string | null
          template?: string
        }
        Relationships: []
      }
      portal_grants: {
        Row: {
          activado_at: string | null
          cliente: string | null
          concedido_desde: string
          concedido_hasta: string
          created_at: string
          email: string
          founder_reserved: boolean
          id: string
          lote: string
          notas: string | null
          plan: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          activado_at?: string | null
          cliente?: string | null
          concedido_desde: string
          concedido_hasta: string
          created_at?: string
          email: string
          founder_reserved?: boolean
          id?: string
          lote: string
          notas?: string | null
          plan?: string
          user_id?: string | null
        }
        Update: {
          activado_at?: string | null
          cliente?: string | null
          concedido_desde?: string
          concedido_hasta?: string
          created_at?: string
          email?: string
          founder_reserved?: boolean
          id?: string
          lote?: string
          notas?: string | null
          plan?: string
          user_id?: string | null
        }
        Relationships: []
      }
      portal_holded_invoices: {
        Row: {
          concept: string | null
          created_at: string
          email: string | null
          error_message: string | null
          holded_doc_id: string | null
          holded_doc_number: string | null
          id: string
          meta: Json | null
          send_error: string | null
          sent_at: string | null
          source_id: string
          source_type: string
          status: string
          total_eur: number
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          concept?: string | null
          created_at?: string
          email?: string | null
          error_message?: string | null
          holded_doc_id?: string | null
          holded_doc_number?: string | null
          id?: string
          meta?: Json | null
          send_error?: string | null
          sent_at?: string | null
          source_id: string
          source_type: string
          status?: string
          total_eur: number
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          concept?: string | null
          created_at?: string
          email?: string | null
          error_message?: string | null
          holded_doc_id?: string | null
          holded_doc_number?: string | null
          id?: string
          meta?: Json | null
          send_error?: string | null
          sent_at?: string | null
          source_id?: string
          source_type?: string
          status?: string
          total_eur?: number
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      portal_ofertas: {
        Row: {
          created_at: string
          email: string
          id: string
          oferta: string
          valida_hasta: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          oferta: string
          valida_hasta: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          oferta?: string
          valida_hasta?: string
        }
        Relationships: []
      }
      portal_radiografias: {
        Row: {
          cid: string
          created_at: string
          id: string
          payload: NonNullable<Json>
          score: number | null
          title: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          cid: string
          created_at?: string
          id?: string
          payload: NonNullable<Json>
          score?: number | null
          title?: string | null
          user_id: string
        }
        Update: {
          cid?: string
          created_at?: string
          id?: string
          payload?: NonNullable<Json>
          score?: number | null
          title?: string | null
          user_id?: string
        }
        Relationships: []
      }
      portal_referrals: {
        Row: {
          code: string
          created_at: string
          id: string
          motivo_descarte: string | null
          paid_at: string | null
          referred_id: string
          referrer_id: string
          reward_kind: string | null
          reward_ref: string | null
          reward_status: string
          rewarded_at: string | null
          trial_extended_at: string | null
        }
        ComputedFields: never
        Insert: {
          code: string
          created_at?: string
          id?: string
          motivo_descarte?: string | null
          paid_at?: string | null
          referred_id: string
          referrer_id: string
          reward_kind?: string | null
          reward_ref?: string | null
          reward_status?: string
          rewarded_at?: string | null
          trial_extended_at?: string | null
        }
        Update: {
          code?: string
          created_at?: string
          id?: string
          motivo_descarte?: string | null
          paid_at?: string | null
          referred_id?: string
          referrer_id?: string
          reward_kind?: string | null
          reward_ref?: string | null
          reward_status?: string
          rewarded_at?: string | null
          trial_extended_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "portal_referrals_referred_id_fkey"
            columns: ["referred_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_referrals_referred_id_fkey"
            columns: ["referred_id"]
            isOneToOne: true
            referencedRelation: "profiles_public"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_referrals_referred_id_fkey"
            columns: ["referred_id"]
            isOneToOne: true
            referencedRelation: "v_cohorte_portal"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_referrals_referrer_id_fkey"
            columns: ["referrer_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_referrals_referrer_id_fkey"
            columns: ["referrer_id"]
            isOneToOne: false
            referencedRelation: "profiles_public"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_referrals_referrer_id_fkey"
            columns: ["referrer_id"]
            isOneToOne: false
            referencedRelation: "v_cohorte_portal"
            referencedColumns: ["id"]
          },
        ]
      }
      portal_trial_notice_log: {
        Row: {
          attempts: number
          claimed_at: string
          id: string
          kind: string
          sent_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          claimed_at?: string
          id?: string
          kind: string
          sent_at?: string | null
          user_id: string
        }
        Update: {
          attempts?: number
          claimed_at?: string
          id?: string
          kind?: string
          sent_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      portal_weekly_digest_log: {
        Row: {
          email: string | null
          sent_at: string
          user_id: string
          week_start: string
        }
        ComputedFields: never
        Insert: {
          email?: string | null
          sent_at?: string
          user_id: string
          week_start: string
        }
        Update: {
          email?: string | null
          sent_at?: string
          user_id?: string
          week_start?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          bio: string | null
          cif: string | null
          created_at: string
          email: string | null
          employees_count: string | null
          full_name: string | null
          has_completed_onboarding: boolean
          iafarma_brand_primary: string | null
          iafarma_brand_secondary: string | null
          iafarma_instagram: string | null
          iafarma_logo_url: string | null
          iafarma_marcas: string[] | null
          iafarma_nombre_comercial: string | null
          iafarma_perfil_fuentes: Json | null
          iafarma_perfil_validado_at: string | null
          iafarma_servicios: string[] | null
          iafarma_tone: string | null
          iafarma_web: string | null
          id: string
          is_seed: boolean
          landing_page: string | null
          last_activity_date: string | null
          last_seen_at: string | null
          level: number
          name_display_preference: string
          opt_out_leaderboard: boolean
          pharmacy_city: string | null
          pharmacy_name: string | null
          plan_comp_prev_role: Database["public"]["Enums"]["user_role"] | null
          plan_comp_until: string | null
          points: number
          position: string | null
          referral_code: string | null
          role: Database["public"]["Enums"]["user_role"]
          specialty_areas: string[] | null
          streak_days: number
          stripe_customer_id: string | null
          student_document_url: string | null
          student_valid_until: string | null
          student_verification_status: string | null
          subscription_role: Database["public"]["Enums"]["user_role"] | null
          subscription_status:
            | Database["public"]["Enums"]["subscription_status"]
            | null
          trial_ends_at: string | null
          updated_at: string
          utm_campaign: string | null
          utm_content: string | null
          utm_medium: string | null
          utm_source: string | null
          utm_term: string | null
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          bio?: string | null
          cif?: string | null
          created_at?: string
          email?: string | null
          employees_count?: string | null
          full_name?: string | null
          has_completed_onboarding?: boolean
          iafarma_brand_primary?: string | null
          iafarma_brand_secondary?: string | null
          iafarma_instagram?: string | null
          iafarma_logo_url?: string | null
          iafarma_marcas?: string[] | null
          iafarma_nombre_comercial?: string | null
          iafarma_perfil_fuentes?: Json | null
          iafarma_perfil_validado_at?: string | null
          iafarma_servicios?: string[] | null
          iafarma_tone?: string | null
          iafarma_web?: string | null
          id: string
          is_seed?: boolean
          landing_page?: string | null
          last_activity_date?: string | null
          last_seen_at?: string | null
          level?: number
          name_display_preference?: string
          opt_out_leaderboard?: boolean
          pharmacy_city?: string | null
          pharmacy_name?: string | null
          plan_comp_prev_role?: Database["public"]["Enums"]["user_role"] | null
          plan_comp_until?: string | null
          points?: number
          position?: string | null
          referral_code?: string | null
          role?: Database["public"]["Enums"]["user_role"]
          specialty_areas?: string[] | null
          streak_days?: number
          stripe_customer_id?: string | null
          student_document_url?: string | null
          student_valid_until?: string | null
          student_verification_status?: string | null
          subscription_role?: Database["public"]["Enums"]["user_role"] | null
          subscription_status?:
            | Database["public"]["Enums"]["subscription_status"]
            | null
          trial_ends_at?: string | null
          updated_at?: string
          utm_campaign?: string | null
          utm_content?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          utm_term?: string | null
        }
        Update: {
          avatar_url?: string | null
          bio?: string | null
          cif?: string | null
          created_at?: string
          email?: string | null
          employees_count?: string | null
          full_name?: string | null
          has_completed_onboarding?: boolean
          iafarma_brand_primary?: string | null
          iafarma_brand_secondary?: string | null
          iafarma_instagram?: string | null
          iafarma_logo_url?: string | null
          iafarma_marcas?: string[] | null
          iafarma_nombre_comercial?: string | null
          iafarma_perfil_fuentes?: Json | null
          iafarma_perfil_validado_at?: string | null
          iafarma_servicios?: string[] | null
          iafarma_tone?: string | null
          iafarma_web?: string | null
          id?: string
          is_seed?: boolean
          landing_page?: string | null
          last_activity_date?: string | null
          last_seen_at?: string | null
          level?: number
          name_display_preference?: string
          opt_out_leaderboard?: boolean
          pharmacy_city?: string | null
          pharmacy_name?: string | null
          plan_comp_prev_role?: Database["public"]["Enums"]["user_role"] | null
          plan_comp_until?: string | null
          points?: number
          position?: string | null
          referral_code?: string | null
          role?: Database["public"]["Enums"]["user_role"]
          specialty_areas?: string[] | null
          streak_days?: number
          stripe_customer_id?: string | null
          student_document_url?: string | null
          student_valid_until?: string | null
          student_verification_status?: string | null
          subscription_role?: Database["public"]["Enums"]["user_role"] | null
          subscription_status?:
            | Database["public"]["Enums"]["subscription_status"]
            | null
          trial_ends_at?: string | null
          updated_at?: string
          utm_campaign?: string | null
          utm_content?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          utm_term?: string | null
        }
        Relationships: []
      }
      promotion_requests: {
        Row: {
          ciudad: string | null
          consent_at: string
          consent_texto_version: string
          created_at: string
          email: string
          estado: string
          farmacia: string | null
          id: string
          mensaje: string | null
          nombre: string
          partner_email: string | null
          promotion_id: string
          referencia: string
          telefono: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          ciudad?: string | null
          consent_at?: string
          consent_texto_version: string
          created_at?: string
          email: string
          estado?: string
          farmacia?: string | null
          id?: string
          mensaje?: string | null
          nombre: string
          partner_email?: string | null
          promotion_id: string
          referencia: string
          telefono?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          ciudad?: string | null
          consent_at?: string
          consent_texto_version?: string
          created_at?: string
          email?: string
          estado?: string
          farmacia?: string | null
          id?: string
          mensaje?: string | null
          nombre?: string
          partner_email?: string | null
          promotion_id?: string
          referencia?: string
          telefono?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "promotion_requests_promotion_id_fkey"
            columns: ["promotion_id"]
            isOneToOne: false
            referencedRelation: "promotions"
            referencedColumns: ["id"]
          },
        ]
      }
      promotions: {
        Row: {
          company_name: string | null
          company_type: string | null
          created_at: string
          description: string | null
          discount_details: string | null
          discount_percentage: number | null
          end_date: string | null
          id: string
          image_url: string | null
          is_active: boolean
          is_featured: boolean
          partner_email: string | null
          promo_code: string | null
          start_date: string | null
          target_url: string | null
          terms_conditions: string | null
          title: string
          valid_until: string | null
          views_count: number
        }
        ComputedFields: never
        Insert: {
          company_name?: string | null
          company_type?: string | null
          created_at?: string
          description?: string | null
          discount_details?: string | null
          discount_percentage?: number | null
          end_date?: string | null
          id?: string
          image_url?: string | null
          is_active?: boolean
          is_featured?: boolean
          partner_email?: string | null
          promo_code?: string | null
          start_date?: string | null
          target_url?: string | null
          terms_conditions?: string | null
          title: string
          valid_until?: string | null
          views_count?: number
        }
        Update: {
          company_name?: string | null
          company_type?: string | null
          created_at?: string
          description?: string | null
          discount_details?: string | null
          discount_percentage?: number | null
          end_date?: string | null
          id?: string
          image_url?: string | null
          is_active?: boolean
          is_featured?: boolean
          partner_email?: string | null
          promo_code?: string | null
          start_date?: string | null
          target_url?: string | null
          terms_conditions?: string | null
          title?: string
          valid_until?: string | null
          views_count?: number
        }
        Relationships: []
      }
      quiz_answers: {
        Row: {
          answer_text: string | null
          attempt_id: string
          created_at: string
          id: string
          is_correct: boolean
          points_earned: number
          question_id: string
          selected_option_id: string | null
        }
        ComputedFields: never
        Insert: {
          answer_text?: string | null
          attempt_id: string
          created_at?: string
          id?: string
          is_correct?: boolean
          points_earned?: number
          question_id: string
          selected_option_id?: string | null
        }
        Update: {
          answer_text?: string | null
          attempt_id?: string
          created_at?: string
          id?: string
          is_correct?: boolean
          points_earned?: number
          question_id?: string
          selected_option_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "quiz_answers_attempt_id_fkey"
            columns: ["attempt_id"]
            isOneToOne: false
            referencedRelation: "quiz_attempts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "quiz_answers_question_id_fkey"
            columns: ["question_id"]
            isOneToOne: false
            referencedRelation: "quiz_questions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "quiz_answers_selected_option_id_fkey"
            columns: ["selected_option_id"]
            isOneToOne: false
            referencedRelation: "quiz_question_options"
            referencedColumns: ["id"]
          },
        ]
      }
      quiz_attempts: {
        Row: {
          answers: Json | null
          attempt_number: number | null
          completed_at: string | null
          correct_answers: number
          id: string
          max_score: number | null
          passed: boolean
          percentage: number | null
          quiz_id: string
          score: number
          started_at: string | null
          time_spent_seconds: number | null
          time_taken_seconds: number | null
          total_questions: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          answers?: Json | null
          attempt_number?: number | null
          completed_at?: string | null
          correct_answers?: number
          id?: string
          max_score?: number | null
          passed?: boolean
          percentage?: number | null
          quiz_id: string
          score?: number
          started_at?: string | null
          time_spent_seconds?: number | null
          time_taken_seconds?: number | null
          total_questions?: number
          user_id: string
        }
        Update: {
          answers?: Json | null
          attempt_number?: number | null
          completed_at?: string | null
          correct_answers?: number
          id?: string
          max_score?: number | null
          passed?: boolean
          percentage?: number | null
          quiz_id?: string
          score?: number
          started_at?: string | null
          time_spent_seconds?: number | null
          time_taken_seconds?: number | null
          total_questions?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "quiz_attempts_quiz_id_fkey"
            columns: ["quiz_id"]
            isOneToOne: false
            referencedRelation: "course_quizzes"
            referencedColumns: ["id"]
          },
        ]
      }
      quiz_question_options: {
        Row: {
          created_at: string
          id: string
          is_correct: boolean
          option_text: string
          order_index: number
          question_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_correct?: boolean
          option_text: string
          order_index?: number
          question_id: string
        }
        Update: {
          created_at?: string
          id?: string
          is_correct?: boolean
          option_text?: string
          order_index?: number
          question_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "quiz_question_options_question_id_fkey"
            columns: ["question_id"]
            isOneToOne: false
            referencedRelation: "quiz_questions"
            referencedColumns: ["id"]
          },
        ]
      }
      quiz_questions: {
        Row: {
          correct_answer: number
          created_at: string
          explanation: string | null
          id: string
          options: NonNullable<Json>
          order_index: number
          points: number
          question: string
          question_text: string | null
          question_type: string | null
          quiz_id: string
        }
        ComputedFields: never
        Insert: {
          correct_answer?: number
          created_at?: string
          explanation?: string | null
          id?: string
          options?: NonNullable<Json>
          order_index?: number
          points?: number
          question: string
          question_text?: string | null
          question_type?: string | null
          quiz_id: string
        }
        Update: {
          correct_answer?: number
          created_at?: string
          explanation?: string | null
          id?: string
          options?: NonNullable<Json>
          order_index?: number
          points?: number
          question?: string
          question_text?: string | null
          question_type?: string | null
          quiz_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "quiz_questions_quiz_id_fkey"
            columns: ["quiz_id"]
            isOneToOne: false
            referencedRelation: "course_quizzes"
            referencedColumns: ["id"]
          },
        ]
      }
      rebotica_calendar_draws: {
        Row: {
          created_at: string
          drawn_at: string
          estado: string
          id: string
          meta: Json | null
          opening_id: string | null
          periodo: string | null
          prize_id: string | null
          temporada: string
          tipo: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          drawn_at?: string
          estado?: string
          id?: string
          meta?: Json | null
          opening_id?: string | null
          periodo?: string | null
          prize_id?: string | null
          temporada: string
          tipo: string
          user_id: string
        }
        Update: {
          created_at?: string
          drawn_at?: string
          estado?: string
          id?: string
          meta?: Json | null
          opening_id?: string | null
          periodo?: string | null
          prize_id?: string | null
          temporada?: string
          tipo?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "rebotica_calendar_draws_opening_id_fkey"
            columns: ["opening_id"]
            isOneToOne: false
            referencedRelation: "rebotica_openings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "rebotica_calendar_draws_prize_id_fkey"
            columns: ["prize_id"]
            isOneToOne: false
            referencedRelation: "rebotica_prizes"
            referencedColumns: ["id"]
          },
        ]
      }
      rebotica_campaigns: {
        Row: {
          created_at: string
          email_campaign_ref: string | null
          estado: string
          id: string
          nombre: string
          partner_id: string | null
          quincena_fin: string
          quincena_inicio: string
          skin: string
          tema: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email_campaign_ref?: string | null
          estado?: string
          id?: string
          nombre: string
          partner_id?: string | null
          quincena_fin: string
          quincena_inicio: string
          skin?: string
          tema?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          email_campaign_ref?: string | null
          estado?: string
          id?: string
          nombre?: string
          partner_id?: string | null
          quincena_fin?: string
          quincena_inicio?: string
          skin?: string
          tema?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "rebotica_campaigns_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "rebotica_partners"
            referencedColumns: ["id"]
          },
        ]
      }
      rebotica_openings: {
        Row: {
          campaign_id: string
          created_at: string
          email_ref: string | null
          expires_at: string
          fulfil_note: string | null
          fulfilled_at: string | null
          id: string
          opened_at: string
          prize_id: string | null
          redeemed_at: string | null
          resource_id: string | null
          reward_type: string
          source: string
          team_subscription_id: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          campaign_id: string
          created_at?: string
          email_ref?: string | null
          expires_at: string
          fulfil_note?: string | null
          fulfilled_at?: string | null
          id?: string
          opened_at?: string
          prize_id?: string | null
          redeemed_at?: string | null
          resource_id?: string | null
          reward_type?: string
          source?: string
          team_subscription_id?: string | null
          user_id: string
        }
        Update: {
          campaign_id?: string
          created_at?: string
          email_ref?: string | null
          expires_at?: string
          fulfil_note?: string | null
          fulfilled_at?: string | null
          id?: string
          opened_at?: string
          prize_id?: string | null
          redeemed_at?: string | null
          resource_id?: string | null
          reward_type?: string
          source?: string
          team_subscription_id?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "rebotica_openings_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "rebotica_campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "rebotica_openings_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "v_rebotica_dashboard"
            referencedColumns: ["campaign_id"]
          },
          {
            foreignKeyName: "rebotica_openings_prize_id_fkey"
            columns: ["prize_id"]
            isOneToOne: false
            referencedRelation: "rebotica_prizes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "rebotica_openings_resource_id_fkey"
            columns: ["resource_id"]
            isOneToOne: false
            referencedRelation: "resources"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "rebotica_openings_team_subscription_id_fkey"
            columns: ["team_subscription_id"]
            isOneToOne: false
            referencedRelation: "team_subscriptions"
            referencedColumns: ["id"]
          },
        ]
      }
      rebotica_participaciones: {
        Row: {
          created_at: string
          id: string
          opening_id: string
          periodo: string
          sorteo_tipo: string
          team_subscription_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          opening_id: string
          periodo: string
          sorteo_tipo: string
          team_subscription_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          opening_id?: string
          periodo?: string
          sorteo_tipo?: string
          team_subscription_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "rebotica_participaciones_opening_id_fkey"
            columns: ["opening_id"]
            isOneToOne: false
            referencedRelation: "rebotica_openings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "rebotica_participaciones_team_subscription_id_fkey"
            columns: ["team_subscription_id"]
            isOneToOne: false
            referencedRelation: "team_subscriptions"
            referencedColumns: ["id"]
          },
        ]
      }
      rebotica_partners: {
        Row: {
          contacto: string | null
          created_at: string
          estado: string
          id: string
          nombre: string
          notas: string | null
          opt_in_texto: string | null
          tipo: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          contacto?: string | null
          created_at?: string
          estado?: string
          id?: string
          nombre: string
          notas?: string | null
          opt_in_texto?: string | null
          tipo?: string
          updated_at?: string
        }
        Update: {
          contacto?: string | null
          created_at?: string
          estado?: string
          id?: string
          nombre?: string
          notas?: string | null
          opt_in_texto?: string | null
          tipo?: string
          updated_at?: string
        }
        Relationships: []
      }
      rebotica_prizes: {
        Row: {
          caducidad_dias: number
          campaign_id: string
          created_at: string
          descripcion: string | null
          id: string
          incomprable: boolean
          partner_id: string | null
          peso: number
          stock_restante: number
          stock_total: number
          tier: string
          tipo: string
          titulo: string
          updated_at: string
          valor_percibido_eur: number | null
        }
        ComputedFields: never
        Insert: {
          caducidad_dias?: number
          campaign_id: string
          created_at?: string
          descripcion?: string | null
          id?: string
          incomprable?: boolean
          partner_id?: string | null
          peso?: number
          stock_restante: number
          stock_total: number
          tier?: string
          tipo: string
          titulo: string
          updated_at?: string
          valor_percibido_eur?: number | null
        }
        Update: {
          caducidad_dias?: number
          campaign_id?: string
          created_at?: string
          descripcion?: string | null
          id?: string
          incomprable?: boolean
          partner_id?: string | null
          peso?: number
          stock_restante?: number
          stock_total?: number
          tier?: string
          tipo?: string
          titulo?: string
          updated_at?: string
          valor_percibido_eur?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "rebotica_prizes_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "rebotica_campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "rebotica_prizes_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "v_rebotica_dashboard"
            referencedColumns: ["campaign_id"]
          },
          {
            foreignKeyName: "rebotica_prizes_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "rebotica_partners"
            referencedColumns: ["id"]
          },
        ]
      }
      rebotica_sorteos: {
        Row: {
          created_at: string
          ganador_team_subscription_id: string | null
          id: string
          periodo: string
          sorteado_at: string
          sorteado_por: string | null
          tipo: string
          total_participaciones: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          ganador_team_subscription_id?: string | null
          id?: string
          periodo: string
          sorteado_at?: string
          sorteado_por?: string | null
          tipo: string
          total_participaciones?: number
        }
        Update: {
          created_at?: string
          ganador_team_subscription_id?: string | null
          id?: string
          periodo?: string
          sorteado_at?: string
          sorteado_por?: string | null
          tipo?: string
          total_participaciones?: number
        }
        Relationships: [
          {
            foreignKeyName: "rebotica_sorteos_ganador_team_subscription_id_fkey"
            columns: ["ganador_team_subscription_id"]
            isOneToOne: false
            referencedRelation: "team_subscriptions"
            referencedColumns: ["id"]
          },
        ]
      }
      resource_downloads: {
        Row: {
          downloaded_at: string | null
          id: string
          resource_id: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          downloaded_at?: string | null
          id?: string
          resource_id?: string | null
          user_id?: string | null
        }
        Update: {
          downloaded_at?: string | null
          id?: string
          resource_id?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "resource_downloads_resource_id_fkey"
            columns: ["resource_id"]
            isOneToOne: false
            referencedRelation: "resources"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "resource_downloads_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "resource_downloads_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles_public"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "resource_downloads_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "v_cohorte_portal"
            referencedColumns: ["id"]
          },
        ]
      }
      resource_generation_control: {
        Row: {
          created_at: string | null
          current_category_index: number | null
          cycle_complete: boolean | null
          id: string
          last_updated: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          current_category_index?: number | null
          cycle_complete?: boolean | null
          id?: string
          last_updated?: string | null
        }
        Update: {
          created_at?: string | null
          current_category_index?: number | null
          cycle_complete?: boolean | null
          id?: string
          last_updated?: string | null
        }
        Relationships: []
      }
      resources: {
        Row: {
          category: Database["public"]["Enums"]["resource_category"]
          created_at: string
          description: string | null
          download_count: number | null
          downloads_count: number
          file_url: string | null
          format: Database["public"]["Enums"]["resource_format"] | null
          id: string
          is_newsletter: boolean
          is_premium: boolean
          is_published: boolean
          newsletter_ref: string | null
          open_until: string | null
          slug: string
          thumbnail_url: string | null
          title: string
          type: Database["public"]["Enums"]["resource_type"]
          updated_at: string
          view_count: number
        }
        ComputedFields: never
        Insert: {
          category?: Database["public"]["Enums"]["resource_category"]
          created_at?: string
          description?: string | null
          download_count?: number | null
          downloads_count?: number
          file_url?: string | null
          format?: Database["public"]["Enums"]["resource_format"] | null
          id?: string
          is_newsletter?: boolean
          is_premium?: boolean
          is_published?: boolean
          newsletter_ref?: string | null
          open_until?: string | null
          slug: string
          thumbnail_url?: string | null
          title: string
          type?: Database["public"]["Enums"]["resource_type"]
          updated_at?: string
          view_count?: number
        }
        Update: {
          category?: Database["public"]["Enums"]["resource_category"]
          created_at?: string
          description?: string | null
          download_count?: number | null
          downloads_count?: number
          file_url?: string | null
          format?: Database["public"]["Enums"]["resource_format"] | null
          id?: string
          is_newsletter?: boolean
          is_premium?: boolean
          is_published?: boolean
          newsletter_ref?: string | null
          open_until?: string | null
          slug?: string
          thumbnail_url?: string | null
          title?: string
          type?: Database["public"]["Enums"]["resource_type"]
          updated_at?: string
          view_count?: number
        }
        Relationships: []
      }
      security_audit_log: {
        Row: {
          created_at: string
          details: NonNullable<Json>
          event_type: string
          id: string
          timestamp: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          details?: NonNullable<Json>
          event_type: string
          id?: string
          timestamp?: string
          user_id?: string | null
        }
        Update: {
          created_at?: string
          details?: NonNullable<Json>
          event_type?: string
          id?: string
          timestamp?: string
          user_id?: string | null
        }
        Relationships: []
      }
      stripe_events: {
        Row: {
          completed_at: string | null
          id: string
          last_error: string | null
          processed_at: string
          type: string | null
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          id: string
          last_error?: string | null
          processed_at?: string
          type?: string | null
        }
        Update: {
          completed_at?: string | null
          id?: string
          last_error?: string | null
          processed_at?: string
          type?: string | null
        }
        Relationships: []
      }
      subscriptions: {
        Row: {
          created_at: string
          current_period_end: string | null
          current_period_start: string | null
          cycle: string | null
          founder_granted: boolean
          id: string
          is_founder: boolean
          plan_id: string | null
          plan_name: string | null
          status: Database["public"]["Enums"]["subscription_status"]
          stripe_customer_id: string | null
          stripe_subscription_id: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          current_period_end?: string | null
          current_period_start?: string | null
          cycle?: string | null
          founder_granted?: boolean
          id?: string
          is_founder?: boolean
          plan_id?: string | null
          plan_name?: string | null
          status?: Database["public"]["Enums"]["subscription_status"]
          stripe_customer_id?: string | null
          stripe_subscription_id?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          current_period_end?: string | null
          current_period_start?: string | null
          cycle?: string | null
          founder_granted?: boolean
          id?: string
          is_founder?: boolean
          plan_id?: string | null
          plan_name?: string | null
          status?: Database["public"]["Enums"]["subscription_status"]
          stripe_customer_id?: string | null
          stripe_subscription_id?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "subscriptions_user_id_profiles_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "subscriptions_user_id_profiles_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles_public"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "subscriptions_user_id_profiles_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "v_cohorte_portal"
            referencedColumns: ["id"]
          },
        ]
      }
      suppressed_emails: {
        Row: {
          created_at: string
          email: string
          id: string
          metadata: Json | null
          reason: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          metadata?: Json | null
          reason: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          metadata?: Json | null
          reason?: string
        }
        Relationships: []
      }
      system_settings: {
        Row: {
          category: string | null
          created_at: string | null
          description: string | null
          id: string
          key: string
          updated_at: string
          value: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          created_at?: string | null
          description?: string | null
          id?: string
          key: string
          updated_at?: string
          value?: NonNullable<Json>
        }
        Update: {
          category?: string | null
          created_at?: string | null
          description?: string | null
          id?: string
          key?: string
          updated_at?: string
          value?: NonNullable<Json>
        }
        Relationships: []
      }
      team_members: {
        Row: {
          created_at: string
          email: string
          expires_at: string | null
          id: string
          invitation_token: string | null
          invited_at: string
          invited_email: string | null
          joined_at: string | null
          member_role: Database["public"]["Enums"]["team_member_role"]
          status: string
          team_id: string
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          expires_at?: string | null
          id?: string
          invitation_token?: string | null
          invited_at?: string
          invited_email?: string | null
          joined_at?: string | null
          member_role?: Database["public"]["Enums"]["team_member_role"]
          status?: string
          team_id: string
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          expires_at?: string | null
          id?: string
          invitation_token?: string | null
          invited_at?: string
          invited_email?: string | null
          joined_at?: string | null
          member_role?: Database["public"]["Enums"]["team_member_role"]
          status?: string
          team_id?: string
          updated_at?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "team_members_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "team_subscriptions"
            referencedColumns: ["id"]
          },
        ]
      }
      team_subscriptions: {
        Row: {
          created_at: string
          id: string
          max_members: number
          name: string
          owner_id: string
          status: string
          stripe_subscription_id: string | null
          subscription_id: string | null
          team_name: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          max_members?: number
          name?: string
          owner_id: string
          status?: string
          stripe_subscription_id?: string | null
          subscription_id?: string | null
          team_name?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          max_members?: number
          name?: string
          owner_id?: string
          status?: string
          stripe_subscription_id?: string | null
          subscription_id?: string | null
          team_name?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "team_subscriptions_subscription_id_fkey"
            columns: ["subscription_id"]
            isOneToOne: false
            referencedRelation: "subscriptions"
            referencedColumns: ["id"]
          },
        ]
      }
      user_achievements: {
        Row: {
          achievement_id: string
          earned_at: string
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          achievement_id: string
          earned_at?: string
          id?: string
          user_id: string
        }
        Update: {
          achievement_id?: string
          earned_at?: string
          id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_achievements_achievement_id_fkey"
            columns: ["achievement_id"]
            isOneToOne: false
            referencedRelation: "achievements"
            referencedColumns: ["id"]
          },
        ]
      }
      user_badges: {
        Row: {
          badge_id: string
          earned_at: string
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          badge_id: string
          earned_at?: string
          id?: string
          user_id: string
        }
        Update: {
          badge_id?: string
          earned_at?: string
          id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_badges_badge_id_fkey"
            columns: ["badge_id"]
            isOneToOne: false
            referencedRelation: "badges"
            referencedColumns: ["id"]
          },
        ]
      }
      user_challenge_progress: {
        Row: {
          challenge_id: string | null
          completed_at: string | null
          created_at: string | null
          current_count: number | null
          id: string
          points_earned: number | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          challenge_id?: string | null
          completed_at?: string | null
          created_at?: string | null
          current_count?: number | null
          id?: string
          points_earned?: number | null
          user_id?: string | null
        }
        Update: {
          challenge_id?: string | null
          completed_at?: string | null
          created_at?: string | null
          current_count?: number | null
          id?: string
          points_earned?: number | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "user_challenge_progress_challenge_id_fkey"
            columns: ["challenge_id"]
            isOneToOne: false
            referencedRelation: "challenges"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_challenge_progress_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_challenge_progress_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles_public"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_challenge_progress_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "v_cohorte_portal"
            referencedColumns: ["id"]
          },
        ]
      }
      user_challenges: {
        Row: {
          challenge_id: string
          completed: boolean
          completed_at: string | null
          created_at: string
          id: string
          progress: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          challenge_id: string
          completed?: boolean
          completed_at?: string | null
          created_at?: string
          id?: string
          progress?: number
          user_id: string
        }
        Update: {
          challenge_id?: string
          completed?: boolean
          completed_at?: string | null
          created_at?: string
          id?: string
          progress?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_challenges_challenge_id_fkey"
            columns: ["challenge_id"]
            isOneToOne: false
            referencedRelation: "challenges"
            referencedColumns: ["id"]
          },
        ]
      }
      user_notification_settings: {
        Row: {
          created_at: string
          email_community: boolean
          email_courses: boolean
          email_promotions: boolean
          email_weekly_digest: boolean
          id: string
          push_notifications: boolean
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email_community?: boolean
          email_courses?: boolean
          email_promotions?: boolean
          email_weekly_digest?: boolean
          id?: string
          push_notifications?: boolean
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          email_community?: boolean
          email_courses?: boolean
          email_promotions?: boolean
          email_weekly_digest?: boolean
          id?: string
          push_notifications?: boolean
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_points: {
        Row: {
          id: string
          level: number | null
          total_points: number | null
          updated_at: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          id?: string
          level?: number | null
          total_points?: number | null
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          id?: string
          level?: number | null
          total_points?: number | null
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "user_points_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_points_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "profiles_public"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_points_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "v_cohorte_portal"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          created_at: string | null
          id: string
          role: Database["public"]["Enums"]["app_role"]
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          updated_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      weekly_challenge_templates: {
        Row: {
          created_at: string
          description: string | null
          id: string
          is_active: boolean
          last_used_at: string | null
          name: string
          points_reward: number
          rotation_order: number | null
          target_count: number
          type: Database["public"]["Enums"]["challenge_type"]
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          last_used_at?: string | null
          name: string
          points_reward?: number
          rotation_order?: number | null
          target_count?: number
          type?: Database["public"]["Enums"]["challenge_type"]
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          last_used_at?: string | null
          name?: string
          points_reward?: number
          rotation_order?: number | null
          target_count?: number
          type?: Database["public"]["Enums"]["challenge_type"]
        }
        Relationships: []
      }
    }
    Views: {
      founder_count: {
        Row: {
          spots_taken: number | null
        }
        ComputedFields: never
        Relationships: []
      }
      profiles_public: {
        Row: {
          avatar_url: string | null
          bio: string | null
          created_at: string | null
          full_name: string | null
          id: string | null
          pharmacy_name: string | null
          position: string | null
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          bio?: string | null
          created_at?: string | null
          full_name?: string | null
          id?: string | null
          pharmacy_name?: string | null
          position?: string | null
        }
        Update: {
          avatar_url?: string | null
          bio?: string | null
          created_at?: string | null
          full_name?: string | null
          id?: string | null
          pharmacy_name?: string | null
          position?: string | null
        }
        Relationships: []
      }
      v_cohorte_portal: {
        Row: {
          alta: string | null
          cajones: number | null
          confirmado: string | null
          cursos: number | null
          cursos_fin: number | null
          descargas: number | null
          dias_activos: number | null
          email: string | null
          eventos: number | null
          foro: number | null
          full_name: string | null
          id: string | null
          is_seed: boolean | null
          landing_page: string | null
          last_seen_at: string | null
          onboarding: boolean | null
          pharmacy_city: string | null
          pharmacy_name: string | null
          primera_accion: string | null
          sesiones_abiertas: number | null
          subscription_role: Database["public"]["Enums"]["user_role"] | null
          subscription_status:
            | Database["public"]["Enums"]["subscription_status"]
            | null
          ultima_visita: string | null
          ultimo_login: string | null
          usos_ia: number | null
          utm_source: string | null
        }
        ComputedFields: never
        Relationships: []
      }
      v_rebotica_consentimientos_diarios: {
        Row: {
          consentimientos: number | null
          dia: string | null
          personas_unicas: number | null
          source: string | null
          tipo: string | null
        }
        ComputedFields: never
        Relationships: []
      }
      v_rebotica_dashboard: {
        Row: {
          aperturas: number | null
          caducados_sin_canjear: number | null
          campaign_estado: string | null
          campaign_id: string | null
          campaign_nombre: string | null
          canjes: number | null
          partner_id: string | null
          pct_canje: number | null
          premios_total: number | null
          quincena_fin: string | null
          quincena_inicio: string | null
          skin: string | null
          stock_consumido: number | null
          stock_restante: number | null
          stock_total: number | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "rebotica_campaigns_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "rebotica_partners"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Functions: {
      activate_weekly_challenge: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      add_image_credits: {
        Args: { p_credits: number; p_user: string }
        Returns: number
      }
      add_image_credits_once: {
        Args: { p_credits: number; p_ref: string; p_user: string }
        Returns: Json
      }
      add_user_points: {
        Args: { _points: number; _user_id: string }
        Returns: undefined
      }
      anonymize_old_applications: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      billing_account_members: {
        Args: { p_acct: string }
        Returns: {
          user_id: string
        }[]
      }
      calculate_quiz_stats: {
        Args: { quiz_id_param: string }
        Returns: {
          average_score: number
          pass_rate: number
          total_attempts: number
          total_users: number
        }[]
      }
      can_access_contact_info: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      can_access_lesson: { Args: { _module_id: string }; Returns: boolean }
      can_access_user_data: {
        Args: { target_user_id: string }
        Returns: boolean
      }
      can_view_thread_author: {
        Args: { thread_author_id: string }
        Returns: boolean
      }
      check_text_quota: { Args: Record<PropertyKey, never>; Returns: Json }
      cif_disponible: { Args: { p_cif: string }; Returns: boolean }
      consume_image_credit: { Args: { p_limit: number }; Returns: number }
      consume_image_credit_v2: { Args: { p_limit: number }; Returns: Json }
      consume_image_pack_credit: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      consume_text_credit: { Args: { p_limit: number }; Returns: number }
      create_notification_for_user: {
        Args: {
          message_param: string
          target_id_param: string
          target_url_param: string
          title_param: string
          type_param?: string
          user_id_param: string
        }
        Returns: undefined
      }
      current_subscription_role: {
        Args: Record<PropertyKey, never>
        Returns: Database["public"]["Enums"]["user_role"]
      }
      deactivate_team_for_owner: { Args: { p_owner: string }; Returns: number }
      delete_email: {
        Args: { message_id: number; queue_name: string }
        Returns: boolean
      }
      ejecutar_sorteo_rebotica: {
        Args: { p_periodo: string; p_tipo: string }
        Returns: string
      }
      email_queue_dispatch: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      enqueue_email: {
        Args: { payload: Json; queue_name: string }
        Returns: number
      }
      ensure_team_subscription: {
        Args: {
          p_owner: string
          p_stripe_subscription_id?: string
          p_team_name?: string
        }
        Returns: string
      }
      expire_stale_sessions: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      format_initials_label: {
        Args: { city: string; full_name: string }
        Returns: string
      }
      founder_reserva_hasta: { Args: { p_uid?: string }; Returns: string }
      get_active_quiz_questions: { Args: { p_quiz_id: string }; Returns: Json }
      get_course_modules: { Args: { p_course_id: string }; Returns: Json }
      get_job_contact_email: { Args: { job_id: string }; Returns: string }
      get_job_contact_email_rpc: { Args: { job_id: string }; Returns: string }
      get_job_contact_email_secure: {
        Args: { job_id_param: string }
        Returns: string
      }
      get_pharmacy_contact_email: {
        Args: { pharmacy_id: string }
        Returns: string
      }
      get_pharmacy_contact_email_secure: {
        Args: { pharmacy_id_param: string }
        Returns: string
      }
      get_team_progress: {
        Args: Record<PropertyKey, never>
        Returns: {
          cursos_completados: number
          cursos_en_curso: number
          email: string
          es_titular: boolean
          evaluaciones_aprobadas: number
          member_user_id: string
          nivel: number
          nombre: string
          puesto: string
          puntos: number
          se_unio: string
          ultima_actividad: string
        }[]
      }
      grant_user_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: undefined
      }
      has_active_paid_subscription: {
        Args: { _user_id: string }
        Returns: boolean
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      image_billing_account: { Args: { p_user: string }; Returns: string }
      image_credit_status: { Args: Record<PropertyKey, never>; Returns: Json }
      image_day_limit: { Args: { p_user: string }; Returns: number }
      image_limits_for_role: {
        Args: { p_role: string }
        Returns: {
          day_limit: number
          month_limit: number
        }[]
      }
      image_month_limit: { Args: { p_user: string }; Returns: number }
      is_active_team_member_of_subscription: {
        Args: { subscription_id: string; user_id: string }
        Returns: boolean
      }
      is_conversation_participant: {
        Args: { conversation_id_param: string }
        Returns: boolean
      }
      is_current_user_admin: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      is_email_admin: { Args: { check_email: string }; Returns: boolean }
      is_paid_user: { Args: { uid: string }; Returns: boolean }
      is_team_member: { Args: { user_id_param: string }; Returns: boolean }
      is_team_owner: { Args: { user_id_param: string }; Returns: boolean }
      is_team_owner_strict: {
        Args: { team_id_param: string; user_id_param: string }
        Returns: boolean
      }
      is_team_subscription_owner: {
        Args: { subscription_id: string; user_id: string }
        Returns: boolean
      }
      job_is_active_and_visible: {
        Args: { job_id_param: string }
        Returns: boolean
      }
      level_for_points: { Args: { p: number }; Returns: number }
      log_security_event: {
        Args: { details: Json; event_type: string; user_id_param?: string }
        Returns: undefined
      }
      mark_conversation_read: {
        Args: { conversation_id_param: string }
        Returns: undefined
      }
      mi_concesion: { Args: Record<PropertyKey, never>; Returns: Json }
      mi_oferta_mes_plus: { Args: Record<PropertyKey, never>; Returns: Json }
      move_to_dlq: {
        Args: {
          dlq_name: string
          message_id: number
          payload: Json
          source_queue: string
        }
        Returns: number
      }
      my_referrals: { Args: Record<PropertyKey, never>; Returns: Json }
      next_promotion_reference: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      notify_oferta_mes_plus: {
        Args: { p_enviar?: boolean; p_limite?: number }
        Returns: {
          o_accion: string
          o_email: string
          o_user_id: string
          o_valida_hasta: string
        }[]
      }
      notify_trial_ending: {
        Args: Record<PropertyKey, never>
        Returns: {
          email: string
          kind: string
          user_id: string
        }[]
      }
      portal_gen_referral_code: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      portal_referral_quota_left: {
        Args: { p_referrer: string }
        Returns: number
      }
      portal_sync_trial_end: { Args: { p_user: string }; Returns: string }
      read_email_batch: {
        Args: { batch_size: number; queue_name: string; vt: number }
        Returns: {
          message: Json
          msg_id: number
          read_ct: number
        }[]
      }
      rebotica_campaign_abierta: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      rebotica_comp_expire: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      rebotica_cron_daily: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      rebotica_digest_interno: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      rebotica_extra_opening_available: {
        Args: { _campaign_id: string; _user_id: string }
        Returns: boolean
      }
      rebotica_extra_opening_status: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      rebotica_my_rewards: {
        Args: Record<PropertyKey, never>
        Returns: {
          campaign_id: string
          campaign_nombre: string
          descripcion: string
          expires_at: string
          fulfil_note: string
          fulfilled_at: string
          opened_at: string
          opening_id: string
          plan_comp_until: string
          prize_id: string
          redeemed_at: string
          resource_id: string
          resource_title: string
          tier: string
          tipo: string
          titulo: string
        }[]
      }
      rebotica_open_cajon: {
        Args: { _campaign_id?: string; _source?: string; _user_id: string }
        Returns: Json
      }
      rebotica_opening_json: { Args: { _opening_id: string }; Returns: Json }
      rebotica_pick_and_consume_prize: {
        Args: { p_campaign_id: string; p_tier: string; p_user_id?: string }
        Returns: string
      }
      rebotica_prize_json: { Args: { _prize_id: string }; Returns: Json }
      rebotica_unlock_resource: {
        Args: { p_resource_id: string }
        Returns: string
      }
      recompute_user_points: { Args: { _user_id: string }; Returns: undefined }
      refund_image_credit: {
        Args: { p_source: string; p_user: string }
        Returns: undefined
      }
      refund_text_credit: { Args: { p_user: string }; Returns: undefined }
      revoke_user_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: undefined
      }
      send_job_message: {
        Args: { body_param: string; conversation_id_param: string }
        Returns: string
      }
      send_weekly_digest: {
        Args: {
          p_dry_run?: boolean
          p_reintentar?: boolean
          p_solo_email?: string
        }
        Returns: Json
      }
      send_welcome_email: {
        Args: {
          p_email: string
          p_nombre: string
          p_trigger: string
          p_user_id: string
        }
        Returns: undefined
      }
      start_job_conversation: {
        Args: { job_id_param: string }
        Returns: string
      }
      submit_job_application: {
        Args: {
          job_id_param: string
          resume_url_param?: string
          summary_param: string
        }
        Returns: string
      }
      submit_quiz_answer: {
        Args: {
          p_answer_text?: string
          p_attempt_id: string
          p_question_id: string
          p_selected_option_id?: string
        }
        Returns: Json
      }
      team_owner_has_paid: {
        Args: { p_owner: string; p_team_id: string }
        Returns: boolean
      }
      text_limits_for_role: {
        Args: { p_role: string }
        Returns: {
          day_limit: number
          month_limit: number
        }[]
      }
      track_resource_download: {
        Args: { p_resource_id: string }
        Returns: undefined
      }
      track_resource_view: {
        Args: { p_resource_id: string }
        Returns: undefined
      }
      trial_dia20_payload: { Args: { p_uid: string }; Returns: Json }
      unsubscribe_weekly_digest: { Args: { p_token: string }; Returns: Json }
      update_challenge_progress: {
        Args: {
          challenge_id_param: string
          new_count_param?: number
          points_earned_param?: number
        }
        Returns: undefined
      }
      update_user_role_admin: {
        Args: {
          new_role: Database["public"]["Enums"]["user_role"]
          new_status?: Database["public"]["Enums"]["subscription_status"]
          target_user_id: string
        }
        Returns: Json
      }
      validate_team_invitation: {
        Args: { invitation_token_param: string; user_email_param: string }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "moderator" | "user"
      challenge_type:
        | "daily"
        | "weekly"
        | "monthly"
        | "special"
        | "course_started"
        | "course_completed"
        | "resource_downloaded"
        | "forum_post"
        | "forum_reply"
        | "quiz_completed"
        | "community_engagement"
      course_category:
        | "ventas"
        | "marketing"
        | "gestion"
        | "liderazgo"
        | "atencion"
        | "otros"
        | "atencion_cliente"
        | "tecnologia"
      notification_type:
        | "system"
        | "course"
        | "forum"
        | "challenge"
        | "achievement"
        | "promotion"
      resource_category:
        | "ventas"
        | "marketing"
        | "gestion"
        | "liderazgo"
        | "atencion"
        | "otros"
        | "finanzas"
        | "digital"
        | "impulso"
      resource_format: "pdf" | "docs" | "url" | "xls" | "video" | "zip"
      resource_type:
        | "pdf"
        | "video"
        | "infografia"
        | "plantilla"
        | "guia"
        | "otro"
        | "protocolo"
        | "calculadora"
        | "checklist"
        | "manual"
        | "herramienta"
      subscription_status:
        | "active"
        | "canceled"
        | "expired"
        | "trialing"
        | "past_due"
      team_member_role: "premium" | "profesional"
      user_role:
        | "freemium"
        | "estudiante"
        | "profesional"
        | "premium"
        | "admin"
        | "plus"
        | "equipo"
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
    Enums: {
      app_role: ["admin", "moderator", "user"],
      challenge_type: [
        "daily",
        "weekly",
        "monthly",
        "special",
        "course_started",
        "course_completed",
        "resource_downloaded",
        "forum_post",
        "forum_reply",
        "quiz_completed",
        "community_engagement",
      ],
      course_category: [
        "ventas",
        "marketing",
        "gestion",
        "liderazgo",
        "atencion",
        "otros",
        "atencion_cliente",
        "tecnologia",
      ],
      notification_type: [
        "system",
        "course",
        "forum",
        "challenge",
        "achievement",
        "promotion",
      ],
      resource_category: [
        "ventas",
        "marketing",
        "gestion",
        "liderazgo",
        "atencion",
        "otros",
        "finanzas",
        "digital",
        "impulso",
      ],
      resource_format: ["pdf", "docs", "url", "xls", "video", "zip"],
      resource_type: [
        "pdf",
        "video",
        "infografia",
        "plantilla",
        "guia",
        "otro",
        "protocolo",
        "calculadora",
        "checklist",
        "manual",
        "herramienta",
      ],
      subscription_status: [
        "active",
        "canceled",
        "expired",
        "trialing",
        "past_due",
      ],
      team_member_role: ["premium", "profesional"],
      user_role: [
        "freemium",
        "estudiante",
        "profesional",
        "premium",
        "admin",
        "plus",
        "equipo",
      ],
    },
  },
} as const
