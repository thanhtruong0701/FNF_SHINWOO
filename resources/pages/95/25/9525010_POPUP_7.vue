<template>
  <v-dialog id="bank-dialog" max-width="1200" v-model="dialogIsShow">
    <v-card>
      <v-card-title class="headline primary-gradient white--text py-2">
        <span>{{ $t("asset_image") }}</span>
        <v-spacer></v-spacer>
        <v-icon dark @click="dialogIsShow = false">mdi-close-thick</v-icon>
      </v-card-title>
      <v-container fluid class="pa-2" v-resize="onResize">
        <v-row dense>
          <v-col md="12">
            <BasePhoto
              v-model="objImageAsset"
              ref="imageAsset"
              @change="receiveDataFromBasePhoto"
            ></BasePhoto>
          </v-col>
        </v-row>
        <v-row dense>
          <v-col md="12">
            <div class="d-flex justify-center">
              <BaseButton
                icon_type="save"
                :btn_text="$t('save')"
                @onclick="onClick('save')"
              ></BaseButton>
            </div>
          </v-col>
        </v-row>
      </v-container>
    </v-card>
  </v-dialog>
</template>

<script>
// form tham khảo 4025000, 5070010, 8040070, 8050050
export default {
  layout: "default",
  middleware: "user",
  props: {
    callBackData: {
      type: Array,
      default() {
        return [];
      },
    },
  },

  components: {},

  data: () => ({
    dialogIsShow: false,
    itemCell: {},
    objImageAsset: {},

    // headerGrdView: [],
    // txtInvDateFr: "",
    // txtInvDateTo: "",
    // txtInvNo: "",
    // txtAccDateFr: "",
    // txtAccDateTo: "",
    // txtTrxNum: "",
    // headerGrdViewTab1: [],
    // headerGrdViewTab2: [],
    // itemCellTab2: {},
    // txtMonth: "",
    // txtAssetNum: "",
    // txtAssetName: "",
    // txtTrxNumAsset: "",
  }),

  async created() {
    await this.getDataList();
    this.initHeader();
  },

  watch: {},

  mounted() {},

  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
  },

  methods: {
    receiveDataFromBasePhoto(data) {
      console.log("1 ", data);
    },
    onClick(action) {
      switch (action) {
        case "save":
          // this.dialogIsShow = false;
          break;
      }
    },
    async getDataList() {},
    initHeader() {},
  },
};
</script>

<style>
</style>
