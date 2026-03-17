<template>
  <v-dialog id="bank-dialog" max-width="1000" v-model="dialogIsShow">
    <v-card>
      <v-card-title class="headline primary-gradient white--text py-2">
        <span>{{ $t("get_start_organzation") }}</span>
        <v-spacer></v-spacer>
        <v-icon dark @click="dialogIsShow = false">mdi-close-thick</v-icon>
      </v-card-title>
      <v-container fluid class="pa-2" v-resize="onResize">
        <v-row dense>
          <v-col md="4">
            <BaseSelect
              :label="$t('company')"
              v-model="itemCom"
              :lstData="lstCom"
              item-text="PARTNER_NAME"
              item-value="PK"
              :text_all="$t('all')"
            />
          </v-col>
          <v-col md="2">
            <BaseInput
              :label="$t('department')"
              v-model="txtDept"
              @keyPressEnter="onClick('search')"
            />
          </v-col>
          <v-col md="1">
            <div class="d-flex justify-center">
              <BaseButton
                icon_type="search"
                :btn_text="$t('search')"
                :disabled="isProcessing"
                @onclick="onClick('search')"
              />
            </div>
          </v-col>
          <v-col md="1"> </v-col>
          <v-col md="3">
            <b>{{ $t("double_click_to_select") }}</b>
          </v-col>
          <v-col md="1">
            <div class="d-flex justify-center">
              <BaseButton
                icon_type="delete"
                :btn_text="$t('delete')"
                :disabled="isProcessing"
                @onclick="onClick('delete')"
              />
            </div>
          </v-col>
        </v-row>
        <v-row dense>
          <BaseGridView
            column-resizing-mode="widget"
            ref="grdView"
            :setting="true"
            :height="limitHeightGrdView"
            :header="headerGrdView"
            selectionmode="singlerow"
            sel_procedure="LG_SEL_9525010_POPUP_2_NOCACHE"
            :filter_paras="[this.txtDept, this.itemCom]"
            @cellDblClick="onDblClickCell"
          >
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
      default() {
        return [];
      },
    },
  },

  components: {},

  data: () => ({
    dialogIsShow: false,
    itemCom: "",
    lstCom: [],
    txtDept: "",
    headerGrdView: [],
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
          // this.$refs.grdView.loadData();
        }, 10);
      }
    },
  },

  mounted() {},

  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    limitHeightGrdView() {
      if (this.windowHeight <= 768) {
        return this.windowHeight * 0.38;
      } else {
        return this.windowHeight * 0.8;
      }
    },
  },

  methods: {
    onDblClickCell(row) {
      let _data = [row.data];
      this.$emit("callBackData", _data);
      this.dialogIsShow = false;
    },
    onClick(action) {
      switch (action) {
        case "search":
          this.$refs.grdView.loadData();
          break;
        case "delete":
          let _data = [
            {
              TCO_COMPANY_PK: "",
              PK: "",
              DEPT_ID: "",
              DEPT_NAME: "",
            },
          ];
          this.$emit("callBackData", _data);
          this.dialogIsShow = false;
          break;
      }
    },
    async getDataList() {
      const resCom = await this._getDataList(
        "LG_SEL_9525010_ALL_SELBOX_NOCACHE",
        ["9"]
      );
      if (resCom.length > 0) {
        this.lstCom = resCom;
      }
    },
    initHeader() {
      this.headerGrdView = [
        {
          dataField: "TCO_COMPANY_PK",
          caption: this.$t("company"),
          width: 120,
          hidden: false,
          vlookup: {
            dataSource: this.lstCom,
            displayExpr: "PARTNER_NAME",
            valueExpr: "PK",
          },
        },
        {
          dataField: "PK",
          caption: this.$t("pk"),
          width: 120,
          hidden: true,
        },
        {
          dataField: "DEPT_ID",
          caption: this.$t("dept_code"),
          width: 120,
          hidden: false,
        },
        {
          dataField: "DEPT_NAME",
          caption: this.$t("dept_name"),
          width: 120,
          hidden: false,
        },
        {
          dataField: "DESCRIPTION",
          caption: this.$t("remark"),
          width: 120,
          hidden: false,
        },
      ];
    },
  },
};
</script>

<style>
</style>
