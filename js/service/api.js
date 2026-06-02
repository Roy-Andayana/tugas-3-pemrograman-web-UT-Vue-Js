const ApiService = {
  async getData() {
    try {
      const response = await fetch("./data/dataBahanAjar.json");
      if (!response.ok) {
        throw new Error("Gagal membaca data JSON");
      }
      const data = await response.json();
      return {
        upbjjList: data.upbjjList || [],
        kategoriList: data.kategoriList || [],
        pengirimanList: data.pengirimanList || [],
        paket: data.paket || [],
        stok: data.stok || [],
        tracking: data.tracking || [],
      };
    } catch (error) {
      console.error("API Error:", error);
      return {
        upbjjList: [],
        kategoriList: [],
        pengirimanList: [],
        paket: [],
        stok: [],
        tracking: [],
      };
    }
  },
};
