Vue.component("stock-table", {
  props: {
    stokList: {
      type: Array,
      default() {
        return [];
      },
    },

    upbjjList: {
      type: Array,
      default() {
        return [];
      },
    },

    kategoriList: {
      type: Array,
      default() {
        return [];
      },
    },
  },

  data() {
    return {
      searchKeyword: "",
      localStok: [],
      showDeleteModal: false,
      selectedIndex: null,
    };
  },

  watch: {
    stokList: {
      immediate: true,
      handler(value) {
        this.localStok = [...value];
      },
    },
  },

  computed: {
    filteredStok() {
      if (!this.searchKeyword) {
        return this.localStok;
      }
      const keyword = this.searchKeyword.toLowerCase();
      return this.localStok.filter((item) => {
        return (
          String(item.kode).toLowerCase().includes(keyword) ||
          String(item.judul).toLowerCase().includes(keyword) ||
          String(item.kategori).toLowerCase().includes(keyword) ||
          String(item.upbjj).toLowerCase().includes(keyword)
        );
      });
    },

    totalData() {
      return this.filteredStok.length;
    },

    totalStok() {
      return this.filteredStok.reduce(
        (total, item) => total + Number(item.qty),
        0,
      );
    },
  },

  methods: {
    tambahPesanan(orderData) {
      alert(
        "Pesanan berhasil disimpan\n\n" +
          "Nama: " +
          orderData.nama +
          "\nNIM: " +
          orderData.nim,
      );
    },

    konfirmasiHapus(index) {
      this.selectedIndex = index;
      this.showDeleteModal = true;
    },

    hapusData() {
      if (this.selectedIndex !== null) {
        this.localStok.splice(this.selectedIndex, 1);
      }

      this.showDeleteModal = false;
      this.selectedIndex = null;
    },
  },

  template: `
    <div class="dashboard-layout">
      <div class="left-panel">
        <order-form
          :upbjj-list="upbjjList"
          :kategori-list="kategoriList"
          @submit-order="tambahPesanan">
        </order-form>
      </div>
      
      <div class="right-panel">
        <div class="summary-box">
          <div class="summary-item">
            <span>Total Judul</span>
            <strong>{{ totalData }}</strong>
          </div>

          <div class="summary-item">
            <span>Total Qty</span>
            <strong>{{ totalStok }}</strong>
          </div>
        </div>

        <div class="search-box">
          <input
            type="text"
            v-model="searchKeyword"
            placeholder="Cari kode, judul, kategori atau UPBJJ">
        </div>

        <div class="table-container">
          <div class="table-header">
            <h3>Data Stok Buku</h3>
          </div>

          <table>
            <thead>
              <tr>
                <th>Kode</th>
                <th>Judul</th>
                <th>Kategori</th>
                <th>UPBJJ</th>
                <th>Lokasi Rak</th>
                <th>Harga</th>
                <th>Qty</th>
                <th>Safety</th>
                <th>Status</th>
                <th>Aksi</th>
              </tr>
            </thead>

            <tbody>
              <tr
                v-for="(item,index) in filteredStok"
                :key="item.kode">
                <td>{{ item.kode }}</td>
                <td>{{ item.judul }}</td>
                <td>{{ item.kategori }}</td>
                <td>{{ item.upbjj }}</td>
                <td>{{ item.lokasiRak }}</td>

                <td>
                  Rp {{ Number(item.harga).toLocaleString('id-ID') }}
                </td>
                <td>{{ item.qty }}</td>
                <td>{{ item.safety }}</td>
                <td>
                  <status-badges
                    :qty="item.qty"
                    :safety="item.safety">
                  </status-badges>
                </td>

                <td>
                  <button
                    class="btn-danger"
                    @click="konfirmasiHapus(index)">
                    Hapus
                  </button>
                </td>

              </tr>
              <tr v-if="filteredStok.length===0">
                <td colspan="10">
                  Tidak ada data
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <app-modal
        :show="showDeleteModal"
        title="Konfirmasi Hapus"
        message="Yakin ingin menghapus data ini?"
        @close="showDeleteModal=false"
        @confirm="hapusData">
      </app-modal>
    </div>
  `,
});
