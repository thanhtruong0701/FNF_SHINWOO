<template>
<v-container fluid class="mt-3 px-0 py-0" v-resize="onResize">
  <v-row dense>
    <v-col md="2" sm="12">
      <v-select dense hide-details :label="$t('company')" item-value="CODEKEY" item-text="CODEDESC" :items="dataList.companyList" v-model="modelVal.lstCompany" :disabled="isProcessing"></v-select>
    </v-col>
    <v-col md="1" sm="6">
      <DatePicker dense hide-details :label="$t('from')" :defaultType="'startOfMonth'" @returnValue="modelVal.dateFrom = $event" :disabled="isProcessing"></DatePicker>
    </v-col>
    <v-col md="1" sm="6">
      <DatePicker dense hide-details :label="$t('to')" :defaultType="'today'" @returnValue="modelVal.dateTo = $event" :disabled="isProcessing"></DatePicker>
    </v-col>
    <v-col md="2" sm="12">
      <v-select dense hide-details :label="$t('wh_name')" item-value="CODEKEY" item-text="CODEDESC" :items="dataList.warehouseList" v-model="modelVal.lstWarehouse" :disabled="isProcessing"></v-select>
    </v-col>
    <v-col md="1" sm="12">
      <v-select dense hide-details :label="$t('transaction')" item-value="CODEKEY" item-text="CODEDESC" :items="dataList.transactionList" v-model="modelVal.lstTransaction" :disabled="isProcessing"></v-select>
    </v-col>
    <v-col md="1" sm="6" class="text-center">
      <v-select dense hide-details :label="$t('status')" item-value="CODEKEY" item-text="CODEDESC" :items="dataList.statusList" v-model="modelVal.lstStatus" :disabled="isProcessing"></v-select>
    </v-col>
    <v-col md="1" sm="6">
      <v-select dense hide-details :label="$t('line')" item-value="CODEKEY" item-text="CODEDESC" :items="dataList.lineList" v-model="modelVal.lstLine" :disabled="isProcessing"></v-select>
    </v-col>
    <v-col md="1" sm="6">
      <BaseInput :label="$t('slip_no')" v-model="modelVal.slip_no" />
    </v-col>
    <v-col md="2" sm="12" class="text-center">
      <v-tooltip bottom>
        <template v-slot:activator="{ on }">
          <v-btn dense icon tile :color="currentTheme" :disabled="isProcessing" @click="onClick('btnSearch')" v-on="on">
            <v-icon>mdi-magnify</v-icon>
          </v-btn>
        </template>
        <span>{{ $t("search", "common") }}</span>
      </v-tooltip>
      <v-tooltip bottom>
        <template v-slot:activator="{ on }">
          <v-btn dense icon tile :color="currentTheme" :disabled="isProcessing" @click="onClick('btnApprove')" v-on="on">
            <v-icon>mdi-check-circle</v-icon>
          </v-btn>
        </template>
        <span>{{ $t("approve", "common") }}</span>
      </v-tooltip>
      <v-tooltip bottom>
        <template v-slot:activator="{ on }">
          <v-btn dense icon tile :color="currentTheme" :disabled="isProcessing" @click="onClick('btnCancel')" v-on="on">
            <v-icon>mdi-cancel</v-icon>
          </v-btn>
        </template>
        <span>{{ $t("cancel", "common") }}</span>
      </v-tooltip>
      <v-tooltip bottom>
        <template v-slot:activator="{ on }">
          <v-btn dense icon tile :color="currentTheme" :disabled="isProcessing" @click="onClick('btnDetail')" v-on="on">
            <v-icon>mdi-table-of-contents</v-icon>
          </v-btn>
        </template>
        <span>{{ $t("detail", "common") }}</span>
      </v-tooltip>
    </v-col>
  </v-row>
  <v-row dense>
    <v-col md="12" sm="12">
      <DataGridView column-resizing-mode="widget" ref="dataGrid" :filterRow='true' :auto_load="false" select_mode="Multiple" :max_height="this.windowHeight * 0.8" :header="this.dataList.headerGrid" sel_procedure="LG_SEL_5060050" upd_procedure="LG_UPD_5060050" @cellClick="OncellClick" @cellDblClick="onCellDbClick" @setDataSource="onAfterLoad" :filter_paras="[this.modelVal.lstCompany, this.modelVal.lstStatus, this.modelVal.lstTransaction, this.modelVal.lstWarehouse, this.modelVal.lstLine, this.modelVal.dateFrom, this.modelVal.dateTo, this.modelVal.slip_no]" :update_paras="['TRANS_PK', 'STATUS', 'TRANSACTION_ID']" />
    </v-col>
  </v-row>

  <v-dialog eager v-model="stockInDialogIsShow" max-width="1500">
    <v-card outlined tile v-resize="onResize">
      <v-card-title class="headline grey lighten-2">{{ $t("stock_in_entry") }}
      </v-card-title>
      <stockinentry ref="refStockInEntry" :paras="[true, '']" v-if="true"> </stockinentry>
    </v-card>
  </v-dialog>

  <v-dialog eager v-model="GDEntryDialogIsShow" max-width="1500">
    <v-card outlined tile v-resize="onResize">
      <v-card-title class="headline grey lighten-2">{{ $t("gd_entry") }}
      </v-card-title>
      <gdentry ref="refGDEntry" :paras="[true, '']" v-if="true"> </gdentry>
    </v-card>
  </v-dialog>

</v-container>
</template>

<script>
import stockinentry from "@/pages/50/30/5030020";
import gdentry from "@/pages/50/10/5010022";
export default {
  layout: "default",
  middleware: "user",
  components: {
    DatePicker: () => import("@/components/control/DatePicker"),
    DataGridView: () => import("@/components/control/DataGridView"),
    stockinentry,
    gdentry
  },
  data: () => ({

    stockInDialogIsShow: false,
    GDEntryDialogIsShow: false,
    TRANS_PK: "",
    TRANSACTION_ID: "",
    COMPANY_PK: "",

    dataList: {
      companyList: [],
      statusList: [],
      transactionList: [],
      warehouseList: [],
      lineList: [],
      headerGrid: [],
    },
    modelVal: {
      lstCompany: null,
      lstStatus: null,
      lstTransaction: null,
      lstWarehouse: null,
      lstLine: null,
      dateFrom: null,
      dateTo: null,
      slip_no: null
    },
  }),
  async created() {
    this.onSetHeader();
    this.LG_LST_5060050("COMPANY");
    this.LG_LST_5060050("STATUS");
    this.LG_LST_5060050("TRANSACTION");
    this.LG_LST_5060050("WAREHOUSE");
    this.LG_LST_5060050("LINE");
  },
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
  },
  methods: {
    async LG_LST_5060050(action) {
      const dso = {
        type: "list",
        selpro: "LG_LST_5060050",
        para: [action, this.user.PK],
      };
      switch (action) {
        case "COMPANY":
          this.dataList.companyList = await this._dsoCall(dso, "select", false);
          this.modelVal.lstCompany = null;
          break;
        case "STATUS":
          this.dataList.statusList = await this._dsoCall(dso, "select", false);
          this.modelVal.lstStatus = null;
          break;
        case "TRANSACTION":
          this.dataList.transactionList = await this._dsoCall( dso, "select", false );
          this.modelVal.lstTransaction = null;
          break;
        case "WAREHOUSE":
          this.dataList.warehouseList = await this._dsoCall( dso, "select", false );
          this.modelVal.lstWarehouse = null;
          break;
        case "LINE":
          this.dataList.lineList = await this._dsoCall(dso, "select", false);
          this.modelVal.lstLine = null;
          break;
      }
    },

    onClick(obj) {
      switch (obj) {
        case "btnSearch":
          this.$refs.dataGrid.loadData();
          break;
        case "btnApprove":
          var selectedDatas = this.$refs.dataGrid.selectedDatas;
          for (let i = 0; i < selectedDatas.length; i++) {
            selectedDatas[i]._rowstatus = "APPROVE";
          }
          this.$refs.dataGrid.saveData();
          break;
        case "btnCancel":
          var selectedDatas = this.$refs.dataGrid.selectedDatas;
          for (let i = 0; i < selectedDatas.length; i++) {
            selectedDatas[i]._rowstatus = "CANCEL";
          }
          this.$refs.dataGrid.saveData();
          break;
        case "btnDetail":
          // console.log(this.$refs.dataGrid);
          if (this._hasValue(this.TRANS_PK)) {
            this.onShowDetail();
          }

          break;
      }
    },

    OncellClick(e) {
      this.TRANS_PK = e.data.TRANS_PK;
      this.TRANSACTION_ID = e.data.TRANSACTION_ID;
      this.COMPANY_PK = e.data.COMPANY_PK;

    },

    onCellDbClick(e) {
      this.TRANS_PK = e.data.TRANS_PK;
      this.TRANSACTION_ID = e.data.TRANSACTION_ID;
      this.COMPANY_PK = e.data.COMPANY_PK;
      this.onShowDetail();
    },

    onAfterLoad() {
      this.TRANS_PK = "";
      this.TRANSACTION_ID = "";
      this.COMPANY_PK = "";
    },

    onShowDetail() {
      if (this.TRANSACTION_ID == "1") {
        this.$refs.refStockInEntry.modelSearch.P_TCO_COMPANY_PK = this.COMPANY_PK;
        ///this.$refs.refStockInEntry.modelSearch.P_STATUS = "4" ; 
        this.$refs.refStockInEntry.modelMaster.PK = this.TRANS_PK;
        this.$refs.refStockInEntry.isPopYN = true;
        this.stockInDialogIsShow = true;
        this.$refs.refStockInEntry.onUpdMaster("select");
        this.$refs.refStockInEntry.isShowLeft = false;
      } else if (this.TRANSACTION_ID == "10") {
        this.$refs.refGDEntry.modelSearch.P_COMPANY_PK = this.COMPANY_PK;
        ///this.$refs.refGDEntry.modelSearch.P_STATUS = "4" ; 
        this.$refs.refGDEntry.modelMaster.PK = this.TRANS_PK;
        this.$refs.refGDEntry.isPopYN = true;
        this.GDEntryDialogIsShow = true;
        this.$refs.refGDEntry.onUpdMaster("select");
        this.$refs.refGDEntry.isShowLeft = false;
      }
    },

    onSetHeader() {
      this.dataList.headerGrid = [
        { dataField: "SEQ", caption: this.$t("seq"), allowEditing: false, },
        { dataField: "TRANSACTION", caption: this.$t("transaction"), allowEditing: false, },
        { dataField: "STATUS_NM", caption: this.$t("status"), allowEditing: false, },
        { dataField: "SLIP_NO", caption: this.$t("slip_no"), allowEditing: false, },
        { dataField: "SLIP_DATE", caption: this.$t("slip_date"), allowEditing: false, dataType: "date" },
        { dataField: "REF_NO", caption: this.$t("ref_no"), allowEditing: false, },
        { dataField: "WH", caption: this.$t("wh"), allowEditing: false, },
        { dataField: "PARTNER_NAME", caption: this.$t("partner"), allowEditing: false, },
        { dataField: "LINE", caption: this.$t("line"), allowEditing: false, },
        { dataField: "CHARGER", caption: this.$t("charger"), allowEditing: false, },
        { dataField: "DESCRIPTION", caption: this.$t("remark"), allowEditing: false, },
        { dataField: "APPROVER", caption: this.$t("approver"), allowEditing: false, },
        { dataField: "APPROVED_BY", caption: this.$t("approved_by"), allowEditing: false, },
        { dataField: "APPROVED_DT", caption: this.$t("approved_date"), allowEditing: false, },
        { dataField: "CANCEL", caption: this.$t("cancel"), allowEditing: false, },
        { dataField: "CANCEL_BY", caption: this.$t("cancel_by"), allowEditing: false, },
        { dataField: "CANCEL_DT", caption: this.$t("cancel_date"), allowEditing: false, },
        { dataField: "COMPANY_NAME", caption: this.$t("company"), allowEditing: false, },
      ];
    },
  },
};
</script>
