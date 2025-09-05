-- CreateTable
CREATE TABLE "public"."device_types" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,

    CONSTRAINT "device_types_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."peripheral_devices" (
    "id" TEXT NOT NULL,
    "uid" TEXT NOT NULL,
    "vendor" TEXT NOT NULL,
    "status" TEXT NOT NULL,
    "last_seen_at" TIMESTAMP(3),
    "gateway_id" TEXT,
    "device_type_id" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "peripheral_devices_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."gateway_logs" (
    "id" TEXT NOT NULL,
    "gateway_id" TEXT NOT NULL,
    "action" TEXT NOT NULL,
    "details" JSONB NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "gateway_logs_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."gateways" (
    "id" TEXT NOT NULL,
    "serial_number" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "ipv4_address" TEXT NOT NULL,
    "status" TEXT NOT NULL,
    "location" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "tenantId" TEXT,

    CONSTRAINT "gateways_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Tenant" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "contact_email" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Tenant_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "peripheral_devices_uid_key" ON "public"."peripheral_devices"("uid");

-- CreateIndex
CREATE UNIQUE INDEX "peripheral_devices_gateway_id_key" ON "public"."peripheral_devices"("gateway_id");

-- CreateIndex
CREATE UNIQUE INDEX "peripheral_devices_device_type_id_key" ON "public"."peripheral_devices"("device_type_id");

-- CreateIndex
CREATE UNIQUE INDEX "gateways_serial_number_key" ON "public"."gateways"("serial_number");

-- CreateIndex
CREATE UNIQUE INDEX "gateways_ipv4_address_key" ON "public"."gateways"("ipv4_address");

-- AddForeignKey
ALTER TABLE "public"."peripheral_devices" ADD CONSTRAINT "peripheral_devices_gateway_id_fkey" FOREIGN KEY ("gateway_id") REFERENCES "public"."gateways"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."peripheral_devices" ADD CONSTRAINT "peripheral_devices_device_type_id_fkey" FOREIGN KEY ("device_type_id") REFERENCES "public"."device_types"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."gateway_logs" ADD CONSTRAINT "gateway_logs_gateway_id_fkey" FOREIGN KEY ("gateway_id") REFERENCES "public"."gateways"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."gateways" ADD CONSTRAINT "gateways_tenantId_fkey" FOREIGN KEY ("tenantId") REFERENCES "public"."Tenant"("id") ON DELETE SET NULL ON UPDATE CASCADE;
