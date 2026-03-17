<template>
<v-container fluid class="px-0 pt-0">
  <v-row align="center" justify="space-between" no-gutters v-show="true">
    <v-col md="4" class="pa-1 py-0">
      <v-card class="pa-1 py-0" outlined tile :height="heightLeft">
        <v-row align="center" justify="space-between" no-gutters class="py-1">
          <v-col md="8" class="px-2 py-1">
            <BaseInput :label="$t('User')" v-model="txtUserSearch01" @keyPressEnter="onSearch('grdUser01')" />
          </v-col>
          <v-col md="4" class="px-2 py-1" align="right">
            <v-row justify="end" class="mr-1">
              <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onSearch('grdUser01')" />
            </v-row>
          </v-col>
        </v-row>
        <v-row align="center" justify="space-between" no-gutters class="py-1">
          <v-col md="12" class="py-1">
            <DataGridView column-resizing-mode="widget" ref="grdUser01" sel_procedure="LG_SEL_CS10070_USER_NOCACHE" upd_procedure="" select_mode="Single" :auto_load="false" :max_height="heightGrdUser" @cellClick="onCellCickgrdUser01" :filter_paras="[txtUserSearch01]" :update_paras="[]" :header="headerLeftUp" />
          </v-col>
        </v-row>

        <v-divider class="my-2"></v-divider>

        <v-row align="center" justify="space-between" no-gutters class="py-1">
          <v-col md="5" class="px-2 py-1" align="right">
            <v-select v-model="cboCompany" :label="$t('company')" :items="lstCompany" item-value="PK" item-text="TEXT" dense hide-details />
          </v-col>
          <v-col md="7" class="px-2 py-1" align="right">
            <v-row justify="end" class="mr-1">
              <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onSearch('grdEntry01')" />
              <BaseButton icon_type="confirm" :btn_text="$t('select')" :disabled="isProcessing" @onclick="onMSelect('grdEntry01')" />
            </v-row>
          </v-col>
        </v-row>
        <v-row align="center" justify="space-between" no-gutters class="py-1">
          <v-col md="9" class="px-2 py-1">
            <BaseSelect item-value="PK" item-text="BIZ_NAME" :label="$t('biz')" :lstData="lstBiz" v-model="itemBiz"> </BaseSelect>
          </v-col>
          <v-col md="3" class="px-2 py-1">

          </v-col>
        </v-row>
        <v-row align="center" justify="space-between" no-gutters class="py-1">
          <v-col md="9" class="px-2 py-1">
            <BaseInput :label="$t('Consignor')" v-model="txtPartnerSearch" @keyPressEnter="onSearch('grdEntry01')" />
          </v-col>
          <v-col md="3" class="px-2 py-1">
            <v-select :label="$t('Consignor_type')" v-model="cboPartnerType" item-value="CODE" item-text="NAME" :items="lstPartnerType" dense hide-details />
          </v-col>
        </v-row>
        <v-row align="center" justify="space-between" no-gutters class="py-1">
          <v-col md="12" class="py-1">
            <DataGridView column-resizing-mode="widget" ref="grdEntry01" sel_procedure="LG_SEL_CS10070_01_NOCACHE" upd_procedure="" select_mode="MultipleHideBox" :auto_load="false" :max_height="heightGrdUser" @cellDblClick="onCellDblCickgrdEntry01" :filter_paras="[
                              cboCompany,
                              cboPartnerType,
                              txtPartnerSearch,
                              txtUserPK,
                              itemBiz,
                            ]" :update_paras="[]" :header="headerLeftDown" />
          </v-col>
        </v-row>
      </v-card>
    </v-col>
    <v-col md="8" class="pa-1">
      <v-card class="pa-1 py-0" outlined tile :height="heightLeft">
        <v-row align="center" justify="space-between" no-gutters class="py-1">
          <v-col md="3" class="px-2 py-1">
            <BaseInput :label="$t('User_ID')" v-model="txtUserID01" readonly />
          </v-col>
          <v-col md="4" class="px-2 py-1">
            <BaseInput :label="$t('Employee_Name')" v-model="txtUserName01" readonly />
          </v-col>
          <v-col md="5" class="px-2 py-1" align="right">
            <v-row justify="end" class="mr-1">
              <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="isProcessing" @onclick="onDelete('grdMapp01')" />
              <BaseButton icon_type="undelete" :btn_text="$t('Un_delete')" :disabled="isProcessing" @onclick="onUnDelete('grdMapp01')" />
              <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="isProcessing" @onclick="onSaveMap('grdMapp01')" />
            </v-row>
          </v-col>
        </v-row>

        <v-row align="center" justify="space-between" no-gutters class="py-1">
          <v-col md="12" class="py-1">
            <DataGridView column-resizing-mode="widget" ref="grdMapp01" sel_procedure="LG_SEL_CS10070_03_NOCACHE" upd_procedure="LG_UPD_CS10070_03" select_mode="MultipleHideBox" :auto_load="false" :max_height="heightGrdMapp" @setDataSource="onAfterLoadGrid('grdMapp01')" :filter_paras="[txtUserPK]" :update_paras="[
                              'PK',
                              'PARTNER_ID',
                              'PARTNER_NAME',
                              'TCO_BUSPARTNER_PK',
                              'TES_USER_PK',
                            ]" :header="headerRight" />
          </v-col>
        </v-row>
      </v-card>
    </v-col>
  </v-row>
</v-container>
</template>

<script>
export default {
  layout: "default",
  middleware: "user",

  components: {},

  data: () => ({
    headerLeftUp: [],
    headerLeftDown: [],
    headerRight: [],
    itemBiz: '',
    lstBiz: [],
    lstCompany: [],
    lstPartnerType: [],
    dsGrdUser: [],
    dsGrdWarehouse: [],
    dsGrdMapping: [],

    cboCompany: "",
    cboPartnerType: "",
    txtPartnerSearch: "",

    txtUserSearch01: "",

    chkAll: "N",

    txtUserPK: "",
    PARTNER_SEARCH: "",
    txtUserID01: "",
    txtUserName01: "",

    txtRefresh: 0,
  }),

  mounted() {
    this.onResize();
  },

  created() {
    /*TODO: */
    this.SYS_SEL_LIST_COMPANY([this.user.PK]);
    this.getListCodes();
    this.initHeader()
  },
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    heightGrdUser() {
      return this.windowHeight * 0.3;
    },
    heightGrdEntry() {
      return this.windowHeight * 0.3;
    },
    heightGrdMapp() {
      return this.windowHeight * 0.75;
    },
    heightLeft() {
      return this.windowHeight * 0.85;
    },
  },

  watch: {},
  methods: {
    initHeader(){
      this.headerLeftUp = [
        { dataField: 'USER_ID', caption: this.$t('User_ID'), allowEditing: false, },
        { dataField: 'USER_NAME', caption: this.$t('Employee_Name'), allowEditing: false, },
        { dataField: 'DEPT_NAME', caption: this.$t('DEPARTMENT'), allowEditing: false, },
        { dataField: 'POSITION_NAME', caption: this.$t('POSITION'), allowEditing: false, },
      ]
      this.headerLeftDown = [
        { dataField: 'PARTNER_ID', caption: this.$t('CONSIGNOR_ID'), allowEditing: false, },
        { dataField: 'PARTNER_NAME', caption: this.$t('CONSIGNOR_NAME'), allowEditing: false, },
        { dataField: 'TAX_CODE', caption: this.$t('TAX_CODE'), allowEditing: false, },
        { dataField: 'ADDR1', caption: this.$t('ADDRESS'), allowEditing: false, },
      ]
      this.headerRight = [
        { dataField: 'PARTNER_ID', caption: this.$t('CONSIGNOR_ID'), allowEditing: false, },
        { dataField: 'PARTNER_NAME', caption: this.$t('CONSIGNOR_NAME'), allowEditing: false, },
      ]
    },
    onCellCickgrdUser01(e) {
      this.txtUserPK = e.data.PK;
      this.txtUserID01 = e.data.USER_ID;
      this.txtUserName01 = e.data.USER_NAME;
      this.onSearch("grdMapp01");
      this.onSearch("grdEntry01");
    },

    onCellDblCickgrdEntry01(e) {
      this.onMSelect("grdEntry01");
    },
    onAfterLoadGrid(pos) {
      switch (pos) {
        case "grdMapp01":
          if (this.txtRefresh == 1) {
            this.txtRefresh = 0;
            this.$refs.grdEntry01.loadData();
          }
          break;
      }
    },
    //============================================
    onSearch(pos) {
      switch (pos) {
        case "grdUser01":
          this.$refs.grdUser01.loadData();
          break;
        case "grdEntry01":
          this.$refs.grdEntry01.loadData();
          break;
        case "grdMapp01":
          this.$refs.grdMapp01.loadData();
          break;
      }
    },
    //============================================
    onMSelect(obj) {
      let selectRows = 0;
      if (obj == "grdEntry01") {
        if (this._hasValue(this.txtUserPK)) {
          selectRows = this.$refs.grdEntry01.getSelectRowsData().length;
          if (selectRows == 0) {
            this.showNotification(
              "danger",
              this.$t("pls_choose_one_detail_first"),
              ""
            );
            return;
          }
          this.$refs.grdEntry01.getSelectRowsData().forEach((item) => {
            let insertRow = {};
            insertRow.PK = "";
            insertRow.PARTNER_ID = item.PARTNER_ID;
            insertRow.PARTNER_NAME = item.PARTNER_NAME;

            insertRow.TCO_BUSPARTNER_PK = item.PK;
            insertRow.TES_USER_PK = this.txtUserPK;
            this.$refs.grdMapp01.addRowStruct(insertRow);
          });
          this.$refs.grdEntry01.deleteRows3();
        } else {
          this.showNotification("danger", this.$t("pls_select_user_first"), "");
        }
      }
    },
    //============================================

    onDelete(p_obj) {
      let selectRows = 0;
      if (p_obj == "grdMapp01") {
        selectRows = this.$refs.grdMapp01.getSelectRowsData().length;
        if (selectRows == 0) {
          return;
        }
        this.$refs.grdMapp01.getSelectRowsData().forEach((item) => {
          if (!this._hasValue(item.PK)) {
            let insertRow = {};
            insertRow.PK = item.TCO_BUSPARTNER_PK;
            insertRow.PARTNER_ID = item.PARTNER_ID;
            insertRow.PARTNER_NAME = item.PARTNER_NAME;
            this.$refs.grdEntry01.addRowStruct(insertRow);
          }
        });
        this.$refs.grdMapp01.deleteRows();
      }
    },
    //==================================================
    onUnDelete(p_obj) {
      if (p_obj == "grdMapp01") {
        this.$refs.grdMapp01.unDeleteRows();
      }
    },
    //===============================================
    onSaveMap(p_obj) {
      if (p_obj == "grdMapp01") {
        this.txtRefresh = 1;
        this.$refs.grdMapp01.saveData();
      }
    },
    //============================================
    async SYS_SEL_LIST_COMPANY(_param) {
      const dso = {
        type: "list",
        selpro: "SYS_SEL_LIST_COMPANY",
        para: _param,
      };
      this.lstCompany = await this._dsoCall(dso, "select", false);
      if (this.lstCompany.length > 0) {
        this.cboCompany = this.lstCompany[0]["PK"];
      }
    },
    async getListCodes() {
      const dsoBiz = {
        type: "list",
        selpro: "CW_SEL_CS10070_BIZ_LST",
      };
      this.lstBiz = await this._dsoCall(dsoBiz, "select", false);
      let lstCommoncode = await this._getCommonCode2(
        ["CODC0010"],
        this.user.TCO_COMPANY_PK
      );
      this.lstPartnerType = lstCommoncode[0];
      this.lstPartnerType.unshift({
        CODE: "",
        NAME: "All"
      });
      this.onSearch("grdUser01");
    },
  },
};
</script>
