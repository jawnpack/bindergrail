export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  public: {
    Tables: {
      users: {
        Row: {
          id: string
          email: string
          display_name: string | null
          avatar_color: string | null
          plan: 'free' | 'premium'
          currency: string
          stripe_customer_id: string | null
          beehiiv_subscriber_id: string | null
          newsletter_subscribed: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          email: string
          display_name?: string | null
          avatar_color?: string | null
          plan?: 'free' | 'premium'
          currency?: string
          stripe_customer_id?: string | null
          beehiiv_subscriber_id?: string | null
          newsletter_subscribed?: boolean
        }
        Update: {
          display_name?: string | null
          avatar_color?: string | null
          plan?: 'free' | 'premium'
          currency?: string
          stripe_customer_id?: string | null
          beehiiv_subscriber_id?: string | null
          newsletter_subscribed?: boolean
        }
        Relationships: []
      }
      pm_monthly_budgets: {
        Row: {
          id: string
          user_id: string
          year: number
          month: number
          budget_amount: number
          currency: string
          created_at: string
        }
        Insert: {
          user_id: string
          year: number
          month: number
          budget_amount: number
          currency?: string
        }
        Update: {
          budget_amount?: number
          currency?: string
        }
        Relationships: []
      }
      pm_transactions: {
        Row: {
          id: string
          user_id: string
          type: 'spend' | 'return' | 'sale'
          name: string
          amount: number
          date: string
          tag: string | null
          tags: string[]
          note: string | null
          destination: 'budget' | 'grail_fund' | null
          bucket_id: string | null
          created_at: string
        }
        Insert: {
          user_id: string
          type: 'spend' | 'return' | 'sale'
          name: string
          amount: number
          date: string
          tag?: string | null
          tags?: string[]
          note?: string | null
          destination?: 'budget' | 'grail_fund' | null
          bucket_id?: string | null
        }
        Update: {
          type?: 'spend' | 'return' | 'sale'
          name?: string
          amount?: number
          date?: string
          tag?: string | null
          tags?: string[]
          note?: string | null
          destination?: 'budget' | 'grail_fund' | null
          bucket_id?: string | null
        }
        Relationships: []
      }
      pm_holds: {
        Row: {
          id: string
          user_id: string
          name: string
          amount: number
          due_date: string
          tag: string | null
          note: string | null
          status: 'pending' | 'done'
          bucket_id: string | null
          created_at: string
        }
        Insert: {
          user_id: string
          name: string
          amount: number
          due_date: string
          tag?: string | null
          note?: string | null
          status?: 'pending' | 'done'
          bucket_id?: string | null
        }
        Update: {
          name?: string
          amount?: number
          due_date?: string
          tag?: string | null
          note?: string | null
          status?: 'pending' | 'done'
          bucket_id?: string | null
        }
        Relationships: []
      }
      pm_wishlist_items: {
        Row: {
          id: string
          user_id: string
          name: string
          target_price: number | null
          note: string | null
          url: string | null
          tag: string | null
          is_grail: boolean
          status: 'active' | 'acquired'
          created_at: string
          updated_at: string
        }
        Insert: {
          user_id: string
          name: string
          target_price?: number | null
          note?: string | null
          url?: string | null
          tag?: string | null
          is_grail?: boolean
          status?: 'active' | 'acquired'
        }
        Update: {
          name?: string
          target_price?: number | null
          note?: string | null
          url?: string | null
          tag?: string | null
          is_grail?: boolean
          status?: 'active' | 'acquired'
        }
        Relationships: []
      }
      pm_grail_fund: {
        Row: {
          id: string
          user_id: string
          wishlist_item_id: string
          amount_saved: number
          updated_at: string
        }
        Insert: {
          user_id: string
          wishlist_item_id: string
          amount_saved?: number
        }
        Update: {
          amount_saved?: number
        }
        Relationships: []
      }
      waitlist: {
        Row: {
          id: string
          email: string
          source: string
          opted_into_newsletter: boolean
          created_at: string
        }
        Insert: {
          email: string
          source?: string
          opted_into_newsletter?: boolean
        }
        Update: {
          opted_into_newsletter?: boolean
        }
        Relationships: []
      }
      pm_wallet_buckets: {
        Row: {
          id: string
          user_id: string
          name: string
          amount: number
          created_at: string
        }
        Insert: {
          user_id: string
          name: string
          amount?: number
        }
        Update: {
          name?: string
          amount?: number
        }
        Relationships: []
      }
      pm_recurring: {
        Row: {
          id: string
          user_id: string
          name: string
          amount: number
          tag: string | null
          note: string | null
          bucket_id: string | null
          cadence: 'weekly' | 'monthly' | 'yearly'
          anchor_date: string
          active_from: string
          auto_reserve: boolean
          paused: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          user_id: string
          name: string
          amount: number
          tag?: string | null
          note?: string | null
          bucket_id?: string | null
          cadence: 'weekly' | 'monthly' | 'yearly'
          anchor_date: string
          active_from: string
          auto_reserve?: boolean
          paused?: boolean
        }
        Update: {
          name?: string
          amount?: number
          tag?: string | null
          note?: string | null
          bucket_id?: string | null
          cadence?: 'weekly' | 'monthly' | 'yearly'
          anchor_date?: string
          active_from?: string
          auto_reserve?: boolean
          paused?: boolean
        }
        Relationships: []
      }
      pm_recurring_occurrences: {
        Row: {
          id: string
          user_id: string
          recurring_id: string
          due_date: string
          status: 'reserved' | 'posted' | 'skipped'
          amount: number
          bucket_id: string | null
          transaction_id: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          user_id: string
          recurring_id: string
          due_date: string
          status: 'reserved' | 'posted' | 'skipped'
          amount: number
          bucket_id?: string | null
          transaction_id?: string | null
        }
        Update: {
          status?: 'reserved' | 'posted' | 'skipped'
          amount?: number
          bucket_id?: string | null
          transaction_id?: string | null
        }
        Relationships: []
      }
      pm_user_settings: {
        Row: {
          user_id: string
          cash_reserve: number
          updated_at: string
          onboarded_at: string | null
          timezone: string | null
        }
        Insert: {
          user_id: string
          cash_reserve?: number
          onboarded_at?: string | null
          timezone?: string | null
        }
        Update: {
          cash_reserve?: number
          onboarded_at?: string | null
          timezone?: string | null
        }
        Relationships: []
      }
      pm_user_tags: {
        Row: {
          id: string
          user_id: string
          name: string
          color: string | null
          created_at: string
        }
        Insert: {
          user_id: string
          name: string
          color?: string | null
        }
        Update: {
          name?: string
          color?: string | null
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      pm_post_occurrence: {
        Args: {
          p_recurring_id: string
          p_due_date: string
          p_date: string
          p_amount?: number | null
        }
        Returns: string
      }
      pm_complete_hold: {
        Args: { p_hold_id: string; p_date: string }
        Returns: string
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}
