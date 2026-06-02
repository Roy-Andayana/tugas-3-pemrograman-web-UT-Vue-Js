Vue.component("do-tracking", {
  props: {
    trackingList: {
      type: Array,
      default() {
        return [];
      },
    },

    paketList: {
      type: Array,
      default() {
        return [];
      },
    },

    pengirimanList: {
      type: Array,
      default() {
        return [];
      },
    },
  },

  data() {
    return {
      keyword: "",
    };
  },

  computed: {
    hasilTracking() {
      if (!this.keyword.trim()) {
        return [];
      }

      const keyword = this.keyword.toLowerCase();
      const hasil = [];
      this.trackingList.forEach((item) => {
        const nomorDO = Object.keys(item)[0];
        const data = item[nomorDO];
        const nama = String(data.nama || "").toLowerCase();
        const nim = String(data.nim || "").toLowerCase();
        const doNumber = nomorDO.toLowerCase();

        if (
          doNumber.includes(keyword) ||
          nama.includes(keyword) ||
          nim.includes(keyword)
        ) {
          hasil.push({
            nomorDO,

            ...data,
          });
        }
      });

      return hasil;
    },

    totalHasil() {
      return this.hasilTracking.length;
    },
  },

  methods: {
    getStatusClass(status) {
      const value = String(status || "").toLowerCase();
      if (value.includes("diterima")) {
        return "status-aman";
      }

      if (value.includes("perjalanan")) {
        return "status-menipis";
      }
      return "status-kosong";
    },

    formatRupiah(nilai) {
      return Number(nilai).toLocaleString("id-ID");
    },
  },

  template: `
    <div>
        <div class="summary-box">
            <h2>
                Tracking Delivery Order
            </h2>
            <p>
                Cari berdasarkan:
                Nomor DO,
                Nama Mahasiswa,
                atau NIM
            </p>
        </div>

        <div class="search-box">
            <input
                type="text"
                v-model="keyword"
                placeholder="Masukkan Nomor DO, Nama atau NIM">
        </div>

        <div
            v-if="keyword">
            <p> Total Hasil: <strong>{{ totalHasil }}</strong></p>
        </div>

        <div
            v-for="item in hasilTracking"
            :key="item.nomorDO"
            class="tracking-card">
            <h3>{{ item.nomorDO }} </h3>
            <p><strong>Nama :</strong>{{ item.nama }}</p>
            <p><strong>NIM :</strong>{{ item.nim }}</p>
            <p><strong>Paket :</strong> {{ item.paket }}</p>
            <p><strong>Ekspedisi :</strong>{{ item.ekspedisi }}</p>
            <p><strong>Tanggal Kirim :</strong>{{ item.tanggalKirim }}</p>
            <p><strong>Total :</strong>Rp {{ formatRupiah(item.total) }}</p>
            <p><strong>Status :</strong><span:class="getStatusClass(item.status)">
            {{ item.status }}</span:class=> </p>

            <div
                v-if="item.perjalanan">
                <h4>Riwayat Perjalanan</h4>
                <ul>
                    <li
                        v-for="(step,index) in item.perjalanan"
                        :key="index">
                        {{ step }}
                    </li>
                </ul>
            </div>
        </div>

        <div class="tracking-card" v-if="keyword && totalHasil===0">
            <p> Data tracking tidak ditemukan.</p>
        </div>
    </div>
    `,
});
