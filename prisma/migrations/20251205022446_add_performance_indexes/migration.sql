-- CreateEnum
CREATE TYPE "TokenTypeEnum" AS ENUM ('ACCESS', 'REFRESH');

-- CreateEnum
CREATE TYPE "USER_ROLE_ENUM" AS ENUM ('USER', 'SUPER_ADMIN');

-- CreateTable
CREATE TABLE "users" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "profile" TEXT DEFAULT '',
    "location" TEXT NOT NULL,
    "role" "USER_ROLE_ENUM" NOT NULL DEFAULT 'USER',
    "passwordHashed" TEXT NOT NULL,
    "isAgreeWithTerms" BOOLEAN NOT NULL DEFAULT true,
    "isAccountVerified" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "otps" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "isRevoked" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "otps_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "expired_tokens" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "token" TEXT NOT NULL,
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "isRevoked" BOOLEAN NOT NULL DEFAULT false,
    "tokenType" "TokenTypeEnum" NOT NULL,
    "revokedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "expired_tokens_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "users_email_key" ON "users"("email");

-- CreateIndex
CREATE INDEX "users_email_idx" ON "users"("email");

-- CreateIndex
CREATE INDEX "users_role_idx" ON "users"("role");

-- CreateIndex
CREATE INDEX "users_isAccountVerified_idx" ON "users"("isAccountVerified");

-- CreateIndex
CREATE INDEX "otps_email_idx" ON "otps"("email");

-- CreateIndex
CREATE INDEX "otps_expiresAt_idx" ON "otps"("expiresAt");

-- CreateIndex
CREATE INDEX "otps_email_expiresAt_idx" ON "otps"("email", "expiresAt");

-- CreateIndex
CREATE INDEX "expired_tokens_token_idx" ON "expired_tokens"("token");

-- CreateIndex
CREATE INDEX "expired_tokens_userId_idx" ON "expired_tokens"("userId");

-- CreateIndex
CREATE INDEX "expired_tokens_expiresAt_idx" ON "expired_tokens"("expiresAt");

-- CreateIndex
CREATE INDEX "expired_tokens_token_expiresAt_idx" ON "expired_tokens"("token", "expiresAt");

-- AddForeignKey
ALTER TABLE "expired_tokens" ADD CONSTRAINT "expired_tokens_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
