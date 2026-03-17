<template>
  <v-dialog id="bank-dialog" max-width="1200" v-model="dialogIsShow">
    <v-card>
      <v-card-title class="headline primary-gradient white--text py-2">
        <span>{{ $t("detail_asset") }}</span>
        <v-spacer></v-spacer>
        <v-icon dark @click="dialogIsShow = false">mdi-close-thick</v-icon>
      </v-card-title>
      <v-container fluid class="pa-2" v-resize="onResize">
        <v-row dense>
          <v-col md="2">
            <b> Code </b>
          </v-col>
          <v-col md="3">
            <BaseInput :label="$t('code')" v-model="txtAssetCode" readonly />
          </v-col>
          <v-col md="2">
            <b>Name</b>
          </v-col>
          <v-col md="3">
            <BaseInput :label="$t('name')" v-model="txtAssetName" readonly />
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
    txtAssetPK: {
      type: Number,
      default: 0,
    },
  },

  components: {},

  data: () => ({
    dialogIsShow: false,
    txtAssetCode: "",
    txtAssetName: "",
    txtPhotoPK: 0,
    txtPhotoLabelPK: 0,
  }),

  async created() {
    this.loadDetailAsset();
  },

  watch: {
    txtAssetPK(val) {
      this.loadDetailAsset();
    },
  },

  mounted() {},

  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
  },

  methods: {
    async loadDetailAsset() {
      const resAsset = await this._getDataList(
        "LG_SEL_9520020_POPUP_1_NOCACHE",
        [this.txtAssetPK]
      );
      if (resAsset.length > 0) {
        this.txtAssetCode = resAsset[0].ASSET_CODE;
        this.txtAssetName = resAsset[0].ASSET_NAME;
        this.txtPhotoPK = resAsset[0].PHOTO_PK;
        this.txtPhotoLabelPK = resAsset[0].PHOTO_LABEL_PK;
      }
    },
  },
};
</script>

<style>
</style>
