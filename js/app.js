new Vue({
  el: "#app",
  data: {
    tab: "stok",
    stokList: [],
    trackingList: [],
    upbjjList: [],
    kategoriList: [],
    paketList: [],
    pengirimanList: [],
  },

  async mounted() {
    const data = await ApiService.getData();
    this.stokList = data.stok;
    this.trackingList = data.tracking;
    this.upbjjList = data.upbjjList;
    this.kategoriList = data.kategoriList;
    this.paketList = data.paket;
    this.pengirimanList = data.pengirimanList;
    console.log("Data berhasil dimuat", data);
  },
});
