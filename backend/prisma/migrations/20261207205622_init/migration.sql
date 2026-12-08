-- CreateTable
CREATE TABLE "tokoh_sejarah" (
    "id" SERIAL NOT NULL,
    "nama" TEXT NOT NULL,
    "negara" TEXT NOT NULL,
    "peran" TEXT NOT NULL,
    "biografi" TEXT NOT NULL,
    "tahunLahir" INTEGER NOT NULL,

    CONSTRAINT "tokoh_sejarah_pkey" PRIMARY KEY ("id")
);
