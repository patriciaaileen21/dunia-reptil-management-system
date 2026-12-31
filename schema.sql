-- Dunia Reptil Management System 2.0 | PostgreSQL
CREATE SEQUENCE IF NOT EXISTS users_seq START 1;
CREATE SEQUENCE IF NOT EXISTS suppliers_seq START 1;
CREATE SEQUENCE IF NOT EXISTS products_seq START 1;
CREATE SEQUENCE IF NOT EXISTS restocks_seq START 1;
CREATE SEQUENCE IF NOT EXISTS customers_seq START 1;
CREATE SEQUENCE IF NOT EXISTS transactions_seq START 1;

CREATE TABLE IF NOT EXISTS users (
 id_login VARCHAR(20) PRIMARY KEY DEFAULT ('USR-' || LPAD(nextval('users_seq')::text,3,'0')),
 nama_lengkap VARCHAR(120) NOT NULL,
 email VARCHAR(254) NOT NULL UNIQUE CHECK (email = lower(email)),
 password_hash TEXT NOT NULL,
 role VARCHAR(20) NOT NULL CHECK (role IN ('owner','admin','gudang','purchasing')),
 last_login TIMESTAMPTZ NULL,
 status_data VARCHAR(10) NOT NULL DEFAULT 'aktif' CHECK (status_data IN ('aktif','nonaktif')),
 created_at TIMESTAMPTZ NOT NULL DEFAULT now(), updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS suppliers (
 id_supplier VARCHAR(20) PRIMARY KEY DEFAULT ('SUP-' || LPAD(nextval('suppliers_seq')::text,3,'0')),
 nama_vendor VARCHAR(160) NOT NULL, kontak_pic VARCHAR(120), nomor_telepon VARCHAR(30), alamat TEXT, catatan TEXT,
 status_data VARCHAR(10) NOT NULL DEFAULT 'aktif' CHECK (status_data IN ('aktif','nonaktif')),
 created_by VARCHAR(20) REFERENCES users(id_login), created_at TIMESTAMPTZ NOT NULL DEFAULT now(), updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS products (
 id_produk VARCHAR(20) PRIMARY KEY DEFAULT ('PRD-' || LPAD(nextval('products_seq')::text,3,'0')),
 nama_produk VARCHAR(160) NOT NULL, tgl_masuk DATE NOT NULL DEFAULT CURRENT_DATE, tgl_restok_terakhir DATE NULL,
 stok_saat_ini INTEGER NOT NULL DEFAULT 0 CHECK (stok_saat_ini >= 0), satuan VARCHAR(40) NOT NULL,
 stok_minimum INTEGER NOT NULL DEFAULT 0 CHECK (stok_minimum >= 0), harga_beli NUMERIC(14,2) NOT NULL CHECK (harga_beli >= 0),
 harga_jual NUMERIC(14,2) NOT NULL CHECK (harga_jual >= 0), id_supplier VARCHAR(20) REFERENCES suppliers(id_supplier),
 nama_vendor VARCHAR(160), catatan TEXT, status_data VARCHAR(10) NOT NULL DEFAULT 'aktif' CHECK (status_data IN ('aktif','nonaktif')),
 created_by VARCHAR(20) REFERENCES users(id_login), created_at TIMESTAMPTZ NOT NULL DEFAULT now(), updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS restocks (
 id_restock VARCHAR(20) PRIMARY KEY DEFAULT ('RST-' || LPAD(nextval('restocks_seq')::text,4,'0')),
 tgl_restok DATE NOT NULL DEFAULT CURRENT_DATE, id_produk VARCHAR(20) NOT NULL REFERENCES products(id_produk),
 qty_masuk INTEGER NOT NULL CHECK (qty_masuk > 0), id_supplier VARCHAR(20) NOT NULL REFERENCES suppliers(id_supplier),
 id_po VARCHAR(80) NULL, catatan TEXT, id_user VARCHAR(20) REFERENCES users(id_login),
 status_data VARCHAR(10) NOT NULL DEFAULT 'aktif' CHECK (status_data IN ('aktif','nonaktif')),
 created_at TIMESTAMPTZ NOT NULL DEFAULT now(), updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS customers (
 id_pelanggan VARCHAR(20) PRIMARY KEY DEFAULT ('PLG-' || LPAD(nextval('customers_seq')::text,3,'0')),
 nama_pelanggan VARCHAR(160) NOT NULL, nomor_telepon VARCHAR(30) NOT NULL, kota_domisili VARCHAR(120),
 status_data VARCHAR(10) NOT NULL DEFAULT 'aktif' CHECK (status_data IN ('aktif','nonaktif')),
 created_by VARCHAR(20) REFERENCES users(id_login), created_at TIMESTAMPTZ NOT NULL DEFAULT now(), updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS transactions (
 id_transaksi VARCHAR(20) PRIMARY KEY DEFAULT ('TRX-' || LPAD(nextval('transactions_seq')::text,4,'0')),
 tgl_transaksi DATE NOT NULL DEFAULT CURRENT_DATE, sumber_penjualan VARCHAR(20) NOT NULL CHECK (sumber_penjualan IN ('Shopee','Offline')),
 id_produk VARCHAR(20) NOT NULL REFERENCES products(id_produk), qty INTEGER NOT NULL CHECK (qty > 0), diskon NUMERIC(14,2) NOT NULL DEFAULT 0 CHECK (diskon >= 0),
 harga_jual_saat_tx NUMERIC(14,2) NOT NULL CHECK (harga_jual_saat_tx >= 0), harga_beli_saat_tx NUMERIC(14,2) NOT NULL CHECK (harga_beli_saat_tx >= 0),
 total_pembayaran NUMERIC(14,2) NOT NULL CHECK (total_pembayaran >= 0), laba_kotor NUMERIC(14,2) NOT NULL,
 metode_pembayaran VARCHAR(30) NOT NULL CHECK (metode_pembayaran IN ('Shopee Pay','Transfer Bank','Cash')),
 catatan TEXT, id_user VARCHAR(20) REFERENCES users(id_login), status_data VARCHAR(10) NOT NULL DEFAULT 'aktif' CHECK (status_data IN ('aktif','nonaktif')),
 created_at TIMESTAMPTZ NOT NULL DEFAULT now(), updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS activity_logs (
 id_log BIGSERIAL PRIMARY KEY, id_user VARCHAR(20) REFERENCES users(id_login), email_percobaan VARCHAR(254), aksi VARCHAR(80) NOT NULL,
 tabel_target VARCHAR(80), id_data VARCHAR(80), detail_ringkas TEXT, ip_address VARCHAR(64), created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
-- Server-side sessions; token hash only. CSRF token is stored server-side.
CREATE TABLE IF NOT EXISTS auth_sessions (
 token_hash CHAR(64) PRIMARY KEY, id_login VARCHAR(20) NOT NULL REFERENCES users(id_login), csrf_token CHAR(64) NOT NULL,
 expires_at TIMESTAMPTZ NOT NULL, created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_sessions_user ON auth_sessions(id_login);
CREATE INDEX IF NOT EXISTS idx_sessions_expiry ON auth_sessions(expires_at);
CREATE TABLE IF NOT EXISTS login_attempts (
 attempt_id BIGSERIAL PRIMARY KEY, ip_address VARCHAR(64) NOT NULL, email VARCHAR(254) NOT NULL, attempted_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_login_attempts_key_time ON login_attempts(ip_address,email,attempted_at);
CREATE INDEX IF NOT EXISTS idx_products_name ON products(nama_produk);
CREATE INDEX IF NOT EXISTS idx_products_supplier ON products(id_supplier);
CREATE INDEX IF NOT EXISTS idx_products_status_stock ON products(status_data,stok_saat_ini,stok_minimum);
CREATE INDEX IF NOT EXISTS idx_restocks_product ON restocks(id_produk);
CREATE INDEX IF NOT EXISTS idx_restocks_supplier ON restocks(id_supplier);
CREATE INDEX IF NOT EXISTS idx_transactions_date ON transactions(tgl_transaksi);
CREATE INDEX IF NOT EXISTS idx_transactions_product ON transactions(id_produk);
CREATE INDEX IF NOT EXISTS idx_customers_name ON customers(nama_pelanggan);
CREATE INDEX IF NOT EXISTS idx_suppliers_name ON suppliers(nama_vendor);
-- No operational/master seed rows are inserted by this schema.
