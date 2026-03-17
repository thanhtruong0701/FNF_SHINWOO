<template>
<v-container fluid class="pa-2" v-resize="onResize">
  <v-row dense>
    <v-col md="2">
      <BaseSelect item-value="PK" item-text="TEXT" :label="$t('company')" :lstData="lstCompany" v-model="itemCompany" disableSearch />
    </v-col>
    <v-col md="2">
      <BaseInput :label="$t('delivery_no_or_loading_no')" v-model="txtDeliNo" @keyPressEnter="onClick('search')" />
    </v-col>
    <v-col md="2">
      <BaseSelect item-value="PK" item-text="PARTNER_NAME" :label="$t('partner')" :lstData="lstPartner" v-model="itemPartner" :text_all="$t('all')" disableSearch />
    </v-col>
    <v-col md="2">
      <BaseSelect item-value="CODE" item-text="NAME" :label="$t('item_group')" :lstData="lstGrpItem" v-model="itemGrpItem" :text_all="$t('all')" disableSearch />
    </v-col>
    <v-col md="2">
      <BaseInput :label="$t('item_name_code')" v-model="txtItemName" @keyPressEnter="onClick01('search')" />
    </v-col>
    
  </v-row>
  <v-row dense>
    <v-col md="2">
      <BaseSelect item-value="CODE" item-text="NAME" :label="$t('w_h_group')" :lstData="lstWHGroup" v-model="itemWHGroup" :text_all="$t('all')" disableSearch />
    </v-col>
    <v-col md="2">
      <BaseSelect item-value="PK" item-text="TEXT" :label="$t('w_h')" :lstData="lstWHouse" v-model="itemWHouse" :text_all="$t('all')" disableSearch />
    </v-col>
    <v-col md="2">
      <BaseInput :label="$t('driver_info')" v-model="txtDriverInfo" @keyPressEnter="onClick01onClick('search')" />
    </v-col>
    <v-col md="1">
      <BaseDatePicker :label="$t('trans_date_from')" v-model="txtTransDateFr" start />
    </v-col>
    <v-col md="1">
      <BaseDatePicker :label="$t('trans_date_to')" v-model="txtTransDateTo" today />
    </v-col>
    <v-col md="1">
      <BaseSelect item-value="CODE" item-text="NAME" :label="$t('loaded')" :lstData="lstLoaded" v-model="itemLoaded" :text_all="$t('all')" disableSearch />
    </v-col>
    <v-col offset-md="1" md="1">
      <div class="d-flex justify-center">
        <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClick01('search')" />
      </div>
    </v-col>
  </v-row>
  <v-row dense>
    <BaseGridView column-resizing-mode="widget" ref="grdD" :setting="true" :multiselect="true" :height="heightGrdD" :header="headerGrdD" sel_procedure="LG_SEL_5010110_1_NOCACHE" :filter_paras="[itemCompany, txtDeliNo, itemPartner, itemGrpItem, txtItemName, itemWHGroup, itemWHouse, txtDriverInfo, txtTransDateFr, txtTransDateTo, itemLoaded]" @cellDblClick="onDblClickCell" @cellClick="onClickCell" />
  </v-row>
  <v-row dense>
    <v-col md="12">
      <BaseGridView column-resizing-mode="widget" ref="grdPL" :setting="true" :multiselect="true" :height="heightGrdPL" :header="headerGrdPL" sel_procedure="LG_SEL_5010110_2_NOCACHE" :filter_paras="[itemCell.TLG_GD_LOADING_M_PK]" />
    </v-col>
    
  </v-row>
</v-container>
</template>

<script>
import moment from "moment";

export default {
  layout: "default",
  middleware: "user",
  props: {
    callBackData: {
      type: Array,
      default: () => {
        return []
      },
    },
  },

  components: {},

  data: () => ({
    headerGrdPL:[],
    lstCompany: [],
    itemCompany: "",
    txtDeliNo: "",
    lstPartner: [],
    itemPartner: "",
    lstGrpItem: [],
    itemGrpItem: "",
    txtItemName: "",
    lstSlipType: [],
    itemSlipType: "",
    lstWHGroup: [],
    itemWHGroup: "",
    lstWHouse: [],
    itemWHouse: "",
    txtDriverInfo: "",
    txtTransDateFr: "",
    txtTransDateTo: "",
    lstLoaded: [{
        CODE: "Y",
        NAME: "Y",
      },
      {
        CODE: "N",
        NAME: "N",
      },
    ],
    itemLoaded: "",
    currentDate: moment(new Date()).format("YYYYMMDD"),
    headerGrdD: [],
    itemCell: {},
  }),

  async created() {
    await this.getDataList();
    this.initHeader();
    // this.txtMoney.toLocaleString("en", {   minimumFractionDigits: 0, maximumFractionDigits: 0, })
    // this.showNotification("warning", this.$t("no_data_to_export"), '');
  },

  watch: {
    itemCompany(val) {
      this.loadParner()
    }
  },

  mounted() {
    let today = new Date();
    // ngày hiện tại giảm xuống 7 ngày
    this.FROM_DT = this._plusdate(today, "", "d", -7);
    // ngày hiện tại tăng lên 1 tuần
    this.FROM_DT = this._plusdate(today, "", "W", 1);
    // ngày hiện tại tăng lên 1 tháng
    this.FROM_DT = this._plusdate(today, "", "M", 1);
  },

  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    heightGrdD() {
      if (this.windowHeight <= 768) {
        return this.windowHeight * 0.38;
      } else {
        return this.windowHeight * 0.4;
      }
    },
    heightGrdPL() {
      if (this.windowHeight <= 768) {
        return this.windowHeight * 0.38;
      } else {
        return this.windowHeight * 0.4;
      }
    },
  },

  methods: {
    onlyUnique(value, index, self) {
      return self.indexOf(value) === index;
    },
    // const uniqueMaHang = onlyMaHang.filter(this.onlyUnique)
    onClickCell(cell) {
      this.itemCell = cell.data;
      this.$refs.grdPL.loadData();
    },
    onDblClickCell(row) {
      let _data = [row.data];
      this.$emit("callBackData", _data);
      this.dialogIsShow = false;
    },
    onClick01(action) {
      switch (action) {
        case "search":
          this.$refs.grdD.loadData();
          break;
        case "select":
          let _data = [this.itemCell];
          this.$emit("callBackData", _data);
          this.dialogIsShow = false;
          break;
      }
    },
    async getDataList() {
      this.lstCompany = await this._getCompanyByUser2(this.user.PK);
      const dso4 = {
        type: "list",
        selpro: "LG_SEL_GRP_ITEM",
        para: [""]
      };
      const result4 = await this._dsoCall(dso4, "select", false);
      this.lstGrpItem = result4
      const dso2 = {
        type: "list",
        selpro: "LG_GET_COMMONCODE",
        para: ["LGIN0210"]
      };
      const result2 = await this._dsoCall(dso2, "select", false);
      this.lstWHGroup = result2
      const dso3 = {
        type: "list",
        selpro: "LG_SEL_COMPANY_WH_V3",
        para: ["", this.user.PK, "CHECKING_WH", "", this.user.TCO_COMPANY_PK, ]
      };
      const result3 = await this._dsoCall(dso3, "select", false);
      this.lstWHouse = result3
      this.loadParner()
    },
    async loadParner() {
      const dso1 = {
        type: "list",
        selpro: "LG_SEL_5010110_PARTNER",
        para: [this.itemCompany]
      };
      const result1 = await this._dsoCall(dso1, "select", false);
      this.lstPartner = result1
    },
    initHeader() {
      this.headerGrdPL = [
        { dataField: "SEQ", caption: this.$t("seq"), width: "auto", allowEditing: false, }, 
        { dataField: "ITEM_NAME", caption: this.$t("item"), width: 120, allowEditing: false, }, 
        { dataField: "ITEM_CODE", caption: this.$t("item_code"), width: 120, allowEditing: false },
        { dataField: "PALLET_SEQUENCE", caption: this.$t("pallet_sequence"), width: "auto", allowEditing: false, }, 
        { dataField: "PALLET_BC", caption: this.$t("pallet_bc"), width: "auto", allowEditing: false, }, 
        { dataField: "STATUS", caption: this.$t("status"), width: "auto", allowEditing: false, },
        { dataField: "QTY", caption: this.$t("qty"), width: "auto", allowEditing: false, },
      ]
      this.headerGrdD = [
        { dataField: "NO", caption: this.$t("no"), width: 120, allowEditing: false, }, 
        { dataField: "LOADING_NO", caption: this.$t("loading_no"), width: 120, allowEditing: false, }, 
        { dataField: "DELIVERY_NO", caption: this.$t("delivery_no"), width: 120, allowEditing: false, }, 
        { dataField: "DELIVERY_DATE", caption: this.$t("delivery_date"), width: 120, allowEditing: false, dataType: "date", }, 
        { dataField: "ITEM_NAME", caption: this.$t("item"), width: 120, allowEditing: false, }, 
        { dataField: "ITEM_CODE", caption: this.$t("item_code"), width: 120, allowEditing: false, }, 
        { dataField: "QUANTITY", caption: this.$t("quantity"), width: 120, allowEditing: false, dataType: "number", formatFloat: 0,}, 
        { dataField: "UOM", caption: this.$t("uom"), width: 120, allowEditing: false, }, 
        { dataField: "PALLET_BC", caption: this.$t("pallet_bc"), width: 120, allowEditing: false, dataType: "number", formatFloat: 0,}, 
        { dataField: "WH_NAME", caption: this.$t("w_h"), width: 120, allowEditing: false, }, 
        { dataField: "ORDER_DATE", caption: this.$t("order_date"), width: 120, allowEditing: false, dataType: "date", }, 
        { dataField: "DRIVER_PHONE", caption: this.$t("driver_phone"), width: 120, allowEditing: false, }, 
        { dataField: "TRUCK_NUMBER", caption: this.$t("truck_number"), width: 120, allowEditing: false, }, 
        { dataField: "CHARGER", caption: this.$t("charger"), width: 120, allowEditing: false, }, 
        { dataField: "TOTAL_AMOUNT", caption: this.$t("total_amount"), width: 120, allowEditing: false, dataType: "number", formatFloat: 2, visible: false}, 
        { dataField: "CCY", caption: this.$t("ccy"), width: 120, allowEditing: false, visible: false }, 
        { dataField: "LOADED", caption: this.$t("loaded"), width: 120, allowEditing: false, }, 
        { dataField: "TLG_GD_LOADING_M_PK", caption: this.$t("tlg_gd_loading_m_pk"), width: 120, allowEditing: false, visible:false },
      ];
    },
  },
};
</script>

<style>
  </style>
