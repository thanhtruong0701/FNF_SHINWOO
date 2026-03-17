<template>
<v-dialog id="bank-dialog" max-width="800" v-model="dialogIsShow">
  <v-card>
    <v-card-title class="headline primary-gradient white--text py-2">
      <span>{{ $t("attach_files") }}</span>
      <v-spacer></v-spacer>
      <v-icon dark @click="dialogIsShow = false">mdi-close-thick</v-icon>
    </v-card-title>
    <v-container fluid class="pa-2" v-resize="onResize">
      <v-row dense>
        <v-col md="4"> </v-col>
        <v-col md="8">
          <div class="d-flex justify-center">
            <BaseButton icon_type="attach" :btn_text="$t('attach_file')" @onclick="onClick('attach_file')" />
            <BaseButton icon_type="undelete" :btn_text="$t('refresh')" @onclick="onClick('refresh')" />
            <BaseButton icon_type="save" :btn_text="$t('save')" @onclick="onClick('save')" />
            <BaseButton icon_type="delete" :btn_text="$t('delete')" @onclick="onClick('delete')" />
            <BaseButton icon_type="down" :btn_text="$t('download')" @onclick="onClick('download')" />
          </div>
        </v-col>
      </v-row>
      <v-row dense>
        <BaseGridView column-resizing-mode="widget" ref="grdF" :setting="true" :multiselect="true" :selectionmode="'singlerow'" :height="limitHeightGrdF" :header="headerGrdF" sel_procedure="LG_SEL_9510020_POPUP_4_NOCACHE" :filter_paras="[this.txtProcessTaskPK]" upd_procedure="LG_UPD_9510020_POPUP_4" :update_paras="paraGrdF" @cellClick="onClickRow">
        </BaseGridView>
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
      default () {
        return [];
      },
    },
    txtProcessTaskPK: {
      type: Number,
      default: 0,
    },
  },

  components: {},

  data: () => ({
    headerGrdF: [],
    dialogIsShow: false,
    paraGrdF: ["PK", "REMARKS", "TLG_MA_MOLD_PK"],
  }),

  async created() {
    await this.getDataList();
    this.initHeader();
  },

  watch: {
    dialogIsShow(val) {
      if (val) {
        // bi loi delay nen phai setimeout, code chay nhanh nen chua kip load ref cua popup.
        setTimeout(() => {
          this.$refs.grdF.loadData();
        }, 10);
      }
    },
  },

  mounted() {},

  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    limitHeightGrdF() {
      if (this.windowHeight <= 768) {
        return this.windowHeight * 0.38;
      } else {
        return this.windowHeight * 0.35;
      }
    },
  },

  methods: {
    async saveImg() {
      const resImg = await this._getDataList(
        "LG_SEL_9510020_POPUP_4_IMAGE_NOCACHE",
        [this.txtImgPK]
      );
      if (resImg.length > 0) {
        // Type imgByte = resImg[0].DATA;
      }
    },
    onClickRow(row) {
      this.txtImgPK = row.data.PK;
    },
    onClick(action) {
      switch (action) {
        case "attach_file":
          // hien popup moi
          break;
        case "refresh":
          this.$refs.grdF.Clear();
          this.$refs.grdF.loadData();
          break;
        case "save":
          this.$refs.grdF.saveData();
          break;
        case "delete":
          // this.$refs.grdF.deleteRows(); // hàm này bị chập 1 nhịp khi grid xài :selectionmode="'singlerow'"
          this.$refs.grdF.onSetMarkedDelete();
          break;
        case "download":
          // download
          this.saveImg();
          break;
      }
    },
    async getDataList() {
      const resGrp = await this._getDataList("LG_SYS_GET_GROUP_ITEM_COMPANY", [
        this.user.PK,
        this.user.PR_LEVEL,
        "Y|Y||||",
        this.user.TCO_COMPANY_PK,
      ]);
      if (resGrp.length > 0) {
        this.lstGrp = resGrp;
      }
      this.itemLang = this.user.USER_LANGUAGE;
    },
    initHeader() {
      this.headerGrdF = [{
          dataField: "PK",
          caption: this.$t("pk"),
          width: 160,
          allowEditing: false,
          hidden: true,
        },
        {
          dataField: "FILENAME",
          caption: this.$t("file_name"),
          width: 160,
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "FILESIZE",
          caption: this.$t("file_size"),
          width: 160,
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "CONTENTTYPE",
          caption: this.$t("file_type"),
          width: 160,
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "REMARKS",
          caption: this.$t("remark"),
          width: 160,
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "TLG_MA_MOLD_PK",
          caption: this.$t("tlg_ma_mold_pk"),
          width: 160,
          allowEditing: false,
          hidden: true,
        },
      ];
      //  {
      //     dataField: "SEQ",
      //     caption: this.$t("seq"),
      //     dataType: "date",
      //     width: 120,
      //     allowEditing: false,
      //     hidden: true,
      //     lookup: {
      //       dataSource: this.lstST,
      //       displayExpr: "NAME",
      //       valueExpr: "CODE",
      //     },
      //     formatFloat: 2,
      //     dataType: "number",
      //   },
    },
  },
};
</script>

<style>
</style>
