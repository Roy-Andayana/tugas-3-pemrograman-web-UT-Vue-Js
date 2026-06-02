Vue.component("app-modal", {
  props: {
    show: {
      type: Boolean,
      default: false,
    },

    title: {
      type: String,
      default: "Informasi",
    },

    message: {
      type: String,
      default: "",
    },
  },

  methods: {
    closeModal() {
      this.$emit("close");
    },

    confirmAction() {
      this.$emit("confirm");
    },
  },

  template: `
        <div
            v-if="show"
            class="modal-overlay">
            <div class="modal-box">
                <div class="modal-header">
                    <h3>
                        {{ title }}
                    </h3>
                </div>

                <div class="modal-body">
                    <p> {{ message }}</p>

                </div>
                <div class="modal-footer">
                    <button class="btn-secondary" @click="closeModal"> Batal </button>
                    <button class="btn-danger" @click="confirmAction"> Hapus </button>
                </div>
            </div>
        </div>
    `,
});
