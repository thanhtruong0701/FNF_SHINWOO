<template>
  <v-dialog id="bank-dialog" max-width="1000" v-model="dialogIsShow">
    <v-card>
      <v-card-title class="headline primary-gradient white--text py-2">
        <span>{{ $t(this.txtNamePop) }}</span>
        <v-spacer></v-spacer>
        <v-icon dark @click="dialogIsShow = false">mdi-close-thick</v-icon>
      </v-card-title>
      <v-container fluid class="pa-2" v-resize="onResize">
        <v-row dense>
          <v-col md="2">
            <BaseSelect
              :label="$t('organnization')"
              v-model="itemOrg"
              :lstData="lstOrg"
              item-text="ORG_NM"
              item-value="PK"
              :text_all="$t('all')"
            />
          </v-col>
          <v-col md="2">
            <BaseSelect
              :label="$t('work_group')"
              v-model="itemWG"
              :lstData="lstWG"
              item-text="WORKGROUP_NM"
              item-value="PK"
              :text_all="$t('all')"
            />
          </v-col>
          <v-col md="2">
            <BaseSelect
              :label="$t('nation')"
              v-model="itemNation"
              :lstData="lstNation"
              item-text="CODE_NM"
              item-value="CODE"
              :text_all="$t('all')"
              disableSearch
            />
          </v-col>
          <v-col md="2">
            <BaseSelect
              :label="$t('status')"
              v-model="itemStatus"
              :lstData="lstStatus"
              item-text="CODE_NM"
              item-value="CODE"
              :text_all="$t('all')"
              disableSearch
            />
          </v-col>
          <v-col md="2">
            <BaseSelect
              :label="$t('search_by')"
              v-model="itemBy"
              :lstData="lstBy"
              item-text="CODE_NM"
              item-value="CODE"
              disableSearch
            />
          </v-col>
          <v-col md="2">
            <BaseInput
              :label="$t('search')"
              v-model="txtSearch"
              @keyPressEnter="onClick('search')"
            />
          </v-col>
          <v-col md="2">
            <div class="d-flex justify-center">
              <BaseButton
                icon_type="search"
                :btn_text="$t('search')"
                :disabled="isProcessing"
                @onclick="onClick('search')"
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
            sel_procedure="LG_SEL_5030040_POPUP_3_NOCACHE"
            :filter_paras="[
              this.itemOrg,
              this.itemWG,
              this.itemBy,
              this.txtSearch,
              this.itemNation,
              this.itemStatus,
            ]"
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
    txtNamePop: {
      type: String,
      default: "",
    },
  },

  components: {},

  data: () => ({
    dialogIsShow: false,
    headerGrdView: [],
    itemOrg: "",
    lstOrg: [],
    itemWG: "",
    lstWG: [],
    itemNation: "",
    lstNation: [],
    itemStatus: "",
    lstStatus: [],
    txtSearch: "",
    itemBy: "",
    lstBy: [
      {
        CODE_NM: "Name",
        CODE: "1",
      },
      {
        CODE_NM: "Emp ID",
        CODE: "2",
      },
      {
        CODE_NM: "Card ID",
        CODE: "3",
      },
      {
        CODE_NM: "Per ID",
        CODE: "4",
      },
    ],

    //==
    itemCom: "",
    lstCom: [],
    txtDept: "",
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
        case "select":
          let _data = [this.itemCell];
          this.$emit("callBackData", _data);
          this.dialogIsShow = false;
          break;
      }
    },
    async getDataList() {
      const resOrg = await this._getDataList(
        "LG_SEL_9520010_SELBOX_NC",
        ["10"]
      );
      if (resOrg.length > 0) {
        this.lstOrg = resOrg;
      }
      const resWG = await this._getDataList(
        "LG_SEL_9520010_SELBOX_NC",
        ["11"]
      );
      if (resWG.length > 0) {
        this.lstWG = resWG;
      }
      const resNation = await this._getDataList(
        "LG_SEL_9520010_SELBOX_NC",
        ["12"]
      );
      if (resNation.length > 0) {
        this.lstNation = resNation;
      }
      const resStatus = await this._getDataList(
        "LG_SEL_9520010_SELBOX_NC",
        ["13"]
      );
      if (resStatus.length > 0) {
        this.lstStatus = resStatus;
      }
    },
    initHeader() {
      this.headerGrdView = [
        {
          dataField: "PK",
          caption: this.$t("pk"),
          width: 120,
          hidden: true,
        },
        {
          dataField: "ORG_NM",
          caption: this.$t("organization"),
          width: 120,
          hidden: false,
        },
        {
          dataField: "TEAM",
          caption: this.$t("work_group"),
          width: 120,
          hidden: false,
        },
        {
          dataField: "EMP_ID",
          caption: this.$t("emp_id"),
          width: 120,
          hidden: false,
        },
        {
          dataField: "ID_NUM",
          caption: this.$t("card_id"),
          width: 120,
          hidden: false,
        },
        {
          dataField: "FULL_NAME",
          caption: this.$t("full_name"),
          width: 120,
          hidden: false,
        },
        {
          dataField: "OLD_ID",
          caption: this.$t("old_code"),
          width: 120,
          hidden: false,
        },
        {
          dataField: "PERSON_ID",
          caption: this.$t("person_id"),
          width: 120,
          hidden: false,
        },
        {
          dataField: "JOIN_DATE",
          caption: this.$t("join_date"),
          width: 120,
          hidden: false,
        },
        {
          dataField: "SOCIAL_NO",
          caption: this.$t("social_no"),
          width: 120,
          hidden: true,
        },
        {
          dataField: "TEL",
          caption: this.$t("tel"),
          width: 120,
          hidden: true,
        },
        {
          dataField: "FULL_FNAME",
          caption: this.$t("full_fname"),
          width: 120,
          hidden: true,
        },
        {
          dataField: "ORG_LNM",
          caption: this.$t("org_lnm"),
          width: 120,
          hidden: true,
        },
        {
          dataField: "COL_A",
          caption: this.$t("col_a"),
          width: 120,
          hidden: true,
        },
        {
          dataField: "COL_B",
          caption: this.$t("col_b"),
          width: 120,
          hidden: true,
        },
        {
          dataField: "POS_TYPE",
          caption: this.$t("pos_type"),
          width: 120,
          hidden: true,
        },
        {
          dataField: "DEPT_PK",
          caption: this.$t("dept_pk"),
          width: 120,
          hidden: true,
        },
        {
          dataField: "PK_1",
          caption: this.$t("pk_1"),
          width: 120,
          hidden: true,
        },
        {
          dataField: "MANAGER_PK",
          caption: this.$t("manager_pk"),
          width: 120,
          hidden: true,
        },
        {
          dataField: "COL_C",
          caption: this.$t("col_c"),
          width: 120,
          hidden: true,
        },
        {
          dataField: "COL_D",
          caption: this.$t("col_d"),
          width: 120,
          hidden: true,
        },
        {
          dataField: "COL_E",
          caption: this.$t("col_e"),
          width: 120,
          hidden: true,
        },
        {
          dataField: "MARRIED_YN",
          caption: this.$t("married_yn"),
          width: 120,
          hidden: true,
        },
        {
          dataField: "PERSON_ID_1",
          caption: this.$t("person_id_1"),
          width: 120,
          hidden: true,
        },
        {
          dataField: "PRESENT_ADDR",
          caption: this.$t("present_addr"),
          width: 120,
          hidden: true,
        },
        {
          dataField: "MANAGER_KIND",
          caption: this.$t("manager_kind"),
          width: 120,
          hidden: true,
        },
        {
          dataField: "COL_F",
          caption: this.$t("col_f"),
          width: 120,
          hidden: false,
        },
        {
          dataField: "EMAIL",
          caption: this.$t("email"),
          width: 120,
          hidden: false,
        },
        {
          dataField: "TCO_COMPANY_PK",
          caption: this.$t("tco_company_pk"),
          width: 120,
          hidden: true,
        },
        {
          dataField: "COL_G", // birthday
          caption: this.$t("col_g"),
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
