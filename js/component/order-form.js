Vue.component("order-form", {
  props: {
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
      form: {
        nama: "",
        nim: "",
        upbjj: "",
        kategori: "",
        jumlah: 1,
      },

      errors: {},
    };
  },

  computed: {
    isValid() {
      return (
        this.form.nama.trim() !== "" &&
        this.form.nim.trim() !== "" &&
        this.form.upbjj !== "" &&
        this.form.kategori !== "" &&
        this.form.jumlah > 0
      );
    },
  },

  methods: {
    validate() {
      this.errors = {};
      if (!this.form.nama.trim()) {
        this.errors.nama = "Nama wajib diisi";
      }
      if (!this.form.nim.trim()) {
        this.errors.nim = "NIM wajib diisi";
      }
      if (!this.form.upbjj) {
        this.errors.upbjj = "Pilih UPBJJ";
      }
      if (!this.form.kategori) {
        this.errors.kategori = "Pilih kategori";
      }
      if (this.form.jumlah < 1) {
        this.errors.jumlah = "Jumlah minimal 1";
      }
      return Object.keys(this.errors).length === 0;
    },

    submitForm() {
      if (!this.validate()) {
        return;
      }
      this.$emit("submit-order", { ...this.form });
      this.resetForm();
    },

    resetForm() {
      this.form = {
        nama: "",
        nim: "",
        upbjj: "",
        kategori: "",
        jumlah: 1,
      };

      this.errors = {};
    },
  },

  template: `
    <div class="order-form">
        <h3>
            Form Pemesanan
        </h3>
        <div>
            <label>Nama Mahasiswa</label>
            <input
                type="text"
                v-model="form.nama">
            <small
                class="error-text"
                v-if="errors.nama">
                {{ errors.nama }}
            </small>
        </div>
        <div>
            <label>NIM</label>
            <input
                type="text"
                v-model="form.nim">
            <small
                class="error-text"
                v-if="errors.nim">
                {{ errors.nim }}
            </small>
        </div>
        <div>
            <label>UPBJJ</label>
            <select v-model="form.upbjj">
                <option value="">
                    Pilih UPBJJ
                </option>
                <option
                    v-for="item in upbjjList"
                    :key="item">
                    {{ item }}
                </option>
            </select>
        </div>

        <div>
            <label>Kategori</label>
            <select v-model="form.kategori">
                <option value="">
                    Pilih Kategori
                </option>
                <option
                    v-for="item in kategoriList"
                    :key="item">
                    {{ item }}
                </option>
            </select>
        </div>

        <div>
            <label>Jumlah</label>
            <input
                type="number"
                min="1"
                v-model.number="form.jumlah">
        </div>

        <button
            class="btn-primary"
            @click="submitForm">
            Simpan
        </button>
        <button
            class="btn-secondary"
            @click="resetForm">
            Reset
        </button>
    </div>
    `,
});
