<template>
<v-container fluid class="px-0 pt-0" v-resize="onResize">
  <v-row no-gutters class=" pl-2 pt-2">
    <v-col cols="12">
      <v-card>
        <v-container fluid class="pt-0">
          <v-row dense>
            <v-col cols="3" class="pl-3 pt-3">
              <v-select dense outlined hide-details item-value="PK" item-text="TEXT" :label="$t('company')" :items="companyList" v-model="selectedCompany" @change="getBizPlaceList"></v-select>
            </v-col>
            <v-col cols="2" class="pl-3 pt-3">
              <datePicker outlined dense :inputValue="month" :label="$t('month')" :type="'month'" @returnValue="month = $event"></datePicker>
            </v-col>
            <!-- biz place-->
            <v-col cols="3" class="pl-3 pt-3">
              <v-select dense hide-details outlined item-value="PK" item-text="TEXT" :label="$t('biz_place')" :items="bizPlaceList" v-model="lstBizPlace"></v-select>
            </v-col>
            <v-col cols="2" class="pa-1" align="center">
              <b style="color:red; ">{{ $t('') }} {{ status }}</b>
            </v-col>
            <v-col cols="2" dense align="right" class="pt-3">
              <div class="d-flex justify-end">
                <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="On_Click('SEARCH')" :disabled="isProcessing" />
                <BaseButton icon_type="process" :btn_text="$t('make_slip')" @onclick="On_Click('MAKE_SLIP')" :disabled="isProcessing" />
                <BaseButton icon_type="cancel" :btn_text="$t('cancel')" @onclick="On_Click('CANCEL')" :disabled="isProcessing" />
              </div>
            </v-col>
          </v-row>
        </v-container>
      </v-card>
    </v-col>
  </v-row>
  <v-row dense v-show="false">
    <v-col md="4" cols="4" class="align-self-center">
      <v-btn-toggle dense mandatory :color="currentTheme" v-model="selectedTab">
        <v-btn value="tabChecking">{{ $t("checking") }}</v-btn>
      </v-btn-toggle>
    </v-col>
  </v-row>
  <v-row dense v-show="selectedTab == 'tabChecking'">
    <v-col cols="12">
      <v-row>
        <v-col cols="12">
          <DataGridView ref="gridData" :header="headerSearch" select_mode="Single" :auto_load="false" :max_height="this.windowHeight - 250" sel_procedure="LG_SEL_6085030" upd_procedure="" :filter_paras="[
                            this.l_pk
                          ]" :update_paras="[
                          ]" />
        </v-col>
      </v-row>
    </v-col>
  </v-row>
  <!-- Data Table -->
  <confirm-dialog ref="dlg_MakeSlip" @onConfirm="On_CallBack_Data(...arguments, 'MAKE_SLIP')"></confirm-dialog>
  <confirm-dialog ref="dlg_Cancel" @onConfirm="On_CallBack_Data(...arguments, 'CANCEL')"></confirm-dialog>
  <alert-dialog ref="alertDialog"></alert-dialog>

</v-container>
</template>

<script>
export default {
  layout: "default",
  middleware: "user",

  components: {
    DataGridView: () => import("@/components/control/DataGridView"),
    accountDialog: () => import("@/components/dialog/AccountDialog"),
    datePicker: () => import("@/components/control/DatePicker"),
    AlertDialog: () => import("@/components/dialog/AlertDialog"),
    ConfirmDialog: () => import("@/components/dialog/ConfirmDialog"),
    partnerDialog: () => import("@/components/dialog/PartnerDialog"),
    transactionTypeDialog: () => import("@/components/dialog/TransactionTypeDialog"),
  },

  data: () => ({
    headerSearch: [],
    selectedCompany: "",
    companyList: [],
    status: "",
    dt_month: "",
    selectedTab: "",
    month: new Date().toISOString().substr(0, 7).replace("-", ""),
    l_pk: "",
    l_status: "",
    l_status_code: "",
    bizPlaceList: [],
    lstBizPlace: "",
  }),
  mounted() {
    //this.On_Click("SEARCH");
  },
  async created() {
    this.selectedCompany = this.user.TCO_COMPANY_PK;
    this.getCompanyList();
    this.getBizPlaceList();
    this.On_Click("SEARCH");
    this.initHeader()
    /* const commoncode = await this._getCommonCode2(
       ["HR0092", "HR0093","HR0201"],
       this.selectedCompany
     );*/
  },
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
  },
  watch: {},
  methods: {
    initHeader(){
      this.headerSearch = [
        { dataField: 'LINE', caption: this.$t('line'), allowEditing: true, },
        { dataField: 'WH', caption: this.$t('ware_house'), allowEditing: true },
        { dataField: 'ITEM_CODE', caption: this.$t('item_code'), allowEditing: true },
        { dataField: 'ITEM_NAME', caption: this.$t('item_name'), allowEditing: true },
        { dataField: 'MSG_ERROR', caption: this.$t('msg_error'), allowEditing: false },
        { dataField: 'MAT_CODE', caption: this.$t('lname'), allowEditing: true },
        { dataField: 'MAT_NAME', caption: this.$t('debit_cd'), allowEditing: false }
      ]
    },
    onScroll() {
      this.scrollInvoked++;
    },
    customizeText2({
      value
    }) {
      return `${this._formatNumber(value, 0)}`;
      this.datetime = moment().format("DDMMYYYY") // Date.now();
    },
    async OnPrint() {},
    /*-------openDialog ---------------*/
    openDialog(row) {},
    async On_CallBack_Data(rtnMess, confirmYN, type) {
      switch (type) {
        case "MAKE_SLIP":
          if (confirmYN == true) {
            const dso1 = {
              type: "process",
              updpro: "LG_PRO_6085030_MAKE_SLIP",
              para: [this.l_pk]
            };
            const result1 = await this._dsoCall(dso1, "process", false);
            var return_msg = result1[0].RETURN_ID;
            if (return_msg == 0) {
              var MSG_ERR = "ERROR!.";
              this.$refs.alertDialog.showAlert("error", "Error", MSG_ERR);
              return;
            } else {
              this.showNotification("success", this.$t("make slip sucessful"), "", 1000);
              this.On_Click("SEARCH");
            }
          } else {
            return;
          }
          break;
        case "CANCEL":
          if (confirmYN == true) {
            const dso2 = {
              type: "process",
              updpro: "LG_PRO_6085030_UNMS",
              para: [this.l_pk]
            };
            const result2 = await this._dsoCall(dso2, "process", false);
            if (result2) {
              var return_msg = result2[0].RETURN_ID;
              if (return_msg == 0) {
                var MSG_ERR = "ERROR!.";
                this.$refs.alertDialog.showAlert("error", "Error", MSG_ERR);
                return;
              } else {
                this.showNotification("success", this.$t("unmake slip sucessful"), "", 1000);
                this.On_Click("SEARCH");
              }
            } else {
              this.result2 = []
            }
          } else {
            return;
          }
          break;
      }
    },
    async On_Click(obj) {
      switch (obj) {
        case "SEARCH":
          const dso = {
            type: "process",
            updpro: "LG_PRO_6085030",
            para: [this.month, this.selectedCompany, this.lstBizPlace]
          };
          const result = await this._dsoCall(dso, "process", false);
          this.l_pk = result[0].MST_PK;
          this.status = result[0].STATUS;
          if (this.status === "MAKE SLIP") {
            this.$refs.gridData.loadData();
          } else {
            this.showNotification("warning", this.$t("pls_make_slip_first"), "", 1000);
            this.$refs.gridData.Clear();
          }
          break;
        case "MAKE_SLIP":
          this.$refs.dlg_MakeSlip.showConfirm(this.$t("do_you_want_to_make_slip"));
          break;
        case "CANCEL":
          this.$refs.dlg_Cancel.showConfirm(this.$t("do_you_want_to_cancel_data"));
          break;
      }
    },
    async getBizPlaceList() {
      const dso_bizplace_list = {
        type: 'list',
        selpro: 'SYS_SEL_BIZ_PLACE_V2',
        para: [this.selectedCompany, this.user.PK]
      }
      this.bizPlaceList = await this._dsoCall(dso_bizplace_list, 'select', false)
      if (this.bizPlaceList.length > 0) {
        this.lstBizPlace = this.bizPlaceList[0].PK;
      } else {
        this.lstBizPlace = [];
      };
    },
    async getCompanyList() {
      const dso = {
        type: "list",
        selpro: "SYS_SEL_LIST_COMPANY",
        para: [this.user.PK]
      };
      const result = await this._dsoCall(dso, "select", false);
      if (result) {
        this.companyList = result;
      } else {
        this.companyList = [];
      };
    }
  }
};
</script>
