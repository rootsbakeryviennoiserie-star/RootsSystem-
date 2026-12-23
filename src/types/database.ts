// Gerado a partir do schema remoto do Supabase (mcp supabase generate_typescript_types).
// Não edite manualmente as tabelas abaixo sem confirmar o schema real no banco.

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  __InternalSupabase: {
    PostgrestVersion: "17.2";
  };
  public: {
    Tables: {
      clientes: {
        Row: {
          created_at: string;
          email: string | null;
          estrelas: number;
          id: string;
          nome_completo: string;
          whatsapp: string;
        };
        Insert: {
          created_at?: string;
          email?: string | null;
          estrelas?: number;
          id?: string;
          nome_completo: string;
          whatsapp: string;
        };
        Update: {
          created_at?: string;
          email?: string | null;
          estrelas?: number;
          id?: string;
          nome_completo?: string;
          whatsapp?: string;
        };
        Relationships: [];
      };
      feedbacks: {
        Row: {
          cliente_id: string | null;
          comentario: string | null;
          created_at: string;
          id: string;
          nota: number | null;
        };
        Insert: {
          cliente_id?: string | null;
          comentario?: string | null;
          created_at?: string;
          id?: string;
          nota?: number | null;
        };
        Update: {
          cliente_id?: string | null;
          comentario?: string | null;
          created_at?: string;
          id?: string;
          nota?: number | null;
        };
        Relationships: [
          {
            foreignKeyName: "feedbacks_cliente_id_fkey";
            columns: ["cliente_id"];
            isOneToOne: false;
            referencedRelation: "clientes";
            referencedColumns: ["id"];
          },
        ];
      };
      pedidos: {
        Row: {
          cliente_id: string | null;
          cliente_nome: string;
          cliente_whatsapp: string;
          created_at: string;
          horario_retirada: string | null;
          id: string;
          itens: Json;
          status: string;
          total: number;
        };
        Insert: {
          cliente_id?: string | null;
          cliente_nome: string;
          cliente_whatsapp: string;
          created_at?: string;
          horario_retirada?: string | null;
          id?: string;
          itens: Json;
          status?: string;
          total: number;
        };
        Update: {
          cliente_id?: string | null;
          cliente_nome?: string;
          cliente_whatsapp?: string;
          created_at?: string;
          horario_retirada?: string | null;
          id?: string;
          itens?: Json;
          status?: string;
          total?: number;
        };
        Relationships: [
          {
            foreignKeyName: "pedidos_cliente_id_fkey";
            columns: ["cliente_id"];
            isOneToOne: false;
            referencedRelation: "clientes";
            referencedColumns: ["id"];
          },
        ];
      };
      produtos: {
        Row: {
          created_at: string;
          descricao: string | null;
          disponivel: boolean;
          foto_url: string | null;
          id: string;
          nome: string;
          preco: number;
          semana_referencia: string;
        };
        Insert: {
          created_at?: string;
          descricao?: string | null;
          disponivel?: boolean;
          foto_url?: string | null;
          id?: string;
          nome: string;
          preco: number;
          semana_referencia?: string;
        };
        Update: {
          created_at?: string;
          descricao?: string | null;
          disponivel?: boolean;
          foto_url?: string | null;
          id?: string;
          nome?: string;
          preco?: number;
          semana_referencia?: string;
        };
        Relationships: [];
      };
      settings: {
        Row: {
          about_photo_url: string | null;
          about_text: string;
          about_title: string;
          endereco: string;
          id: number;
          instagram_handle: string;
          pickup_days: number[];
          pickup_end: string;
          pickup_interval_minutes: number;
          pickup_start: string;
          updated_at: string;
          whatsapp_number: string;
        };
        Insert: {
          about_photo_url?: string | null;
          about_text?: string;
          about_title?: string;
          endereco?: string;
          id?: number;
          instagram_handle?: string;
          pickup_days?: number[];
          pickup_end?: string;
          pickup_interval_minutes?: number;
          pickup_start?: string;
          updated_at?: string;
          whatsapp_number?: string;
        };
        Update: {
          about_photo_url?: string | null;
          about_text?: string;
          about_title?: string;
          endereco?: string;
          id?: number;
          instagram_handle?: string;
          pickup_days?: number[];
          pickup_end?: string;
          pickup_interval_minutes?: number;
          pickup_start?: string;
          updated_at?: string;
          whatsapp_number?: string;
        };
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};

export type Tables<T extends keyof Database["public"]["Tables"]> =
  Database["public"]["Tables"][T]["Row"];
export type TablesInsert<T extends keyof Database["public"]["Tables"]> =
  Database["public"]["Tables"][T]["Insert"];
export type TablesUpdate<T extends keyof Database["public"]["Tables"]> =
  Database["public"]["Tables"][T]["Update"];

export type Produto = Tables<"produtos">;
export type Cliente = Tables<"clientes">;
export type Pedido = Tables<"pedidos">;
export type Feedback = Tables<"feedbacks">;
export type Settings = Tables<"settings">;

export type ItemPedido = {
  produto_id: string;
  nome: string;
  quantidade: number;
  preco_unitario: number;
};
