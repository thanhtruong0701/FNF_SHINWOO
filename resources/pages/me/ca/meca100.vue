<template>
<v-container fluid v-resize="onResize">
  <v-row dense>
    <div class="div26"></div>
    <div :class="boolActive00 ? 'div25' : 'div03'">
      <table class="table01" @click="onClick('IT00')">
        <tr>
          <th class="th01">
            ALL
          </th>
        </tr>
        <tr>
          <td class="td01">
            <p class="p04"> {{ this.totalEAall!=null ? this.totalEAall.toLocaleString("en", {   minimumFractionDigits: 0, maximumFractionDigits: 0, }) : 0 }} </p>
            <p class="p05">&nbsp;EA</p>
          </td>
        </tr>
      </table>
    </div>
    <div :class="boolActive01 ? 'div25' : 'div03'">
      <table class="table01" @click="onClick('IT01')">
        <tr>
          <th class="th01">
            AUTO
          </th>
        </tr>
        <tr>
          <td class="td01">
            <p class="p04"> {{this.objAuto.EA!=null ? this.objAuto.EA.toLocaleString("en", {   minimumFractionDigits: 0, maximumFractionDigits: 0, }) : 0}} </p>
            <p class="p05">&nbsp;EA</p>
          </td>
        </tr>
      </table>
    </div>
    <div :class="boolActive02 ? 'div25' : 'div03'">
      <table class="table01" @click="onClick('IT02')">
        <tr>
          <th class="th01">
            GENT
          </th>
        </tr>
        <tr>
          <td class="td01">
            <p class="p04"> {{this.objGent.EA!=null ? this.objGent.EA.toLocaleString("en", {   minimumFractionDigits: 0, maximumFractionDigits: 0, }) : 0}} </p>
            <p class="p05">&nbsp;EA</p>
          </td>
        </tr>
      </table>
    </div>
    <div :class="boolActive03 ? 'div25' : 'div03'">
      <table class="table01" @click="onClick('IT03')">
        <tr>
          <th class="th01">
            JSS
          </th>
        </tr>
        <tr>
          <td class="td01">
            <p class="p04"> {{this.objJss.EA!=null ? this.objJss.EA.toLocaleString("en", {   minimumFractionDigits: 0, maximumFractionDigits: 0, }) : 0}} </p>
            <p class="p05">&nbsp;EA</p>
          </td>
        </tr>
      </table>
    </div>
    <div :class="boolActive04 ? 'div25' : 'div03'">
      <table class="table01" @click="onClick('IT04')">
        <tr>
          <th class="th01">
            ZF
          </th>
        </tr>
        <tr>
          <td class="td01">
            <p class="p04"> {{this.objZf.EA!=null ? this.objZf.EA.toLocaleString("en", {   minimumFractionDigits: 0, maximumFractionDigits: 0, }) : 0}} </p>
            <p class="p05">&nbsp;EA</p>
          </td>
        </tr>
      </table>
    </div>
    <div :class="boolActive05 ? 'div25' : 'div03'">
      <table class="table01" @click="onClick('IT05')">
        <tr>
          <th class="th01">
            THE OTHER
          </th>
        </tr>
        <tr>
          <td class="td01">
            <p class="p04"> {{this.objOther.EA!=null ? this.objOther.EA.toLocaleString("en", {   minimumFractionDigits: 0, maximumFractionDigits: 0, }) : 0}} </p>
            <p class="p05">&nbsp;EA</p>
          </td>
        </tr>
      </table>
    </div>
  </v-row>
  <v-row dense>
    <div style="margin-top:15px"></div>
  </v-row>
  <v-row dense>
    <v-col lg="3" cols="12">
      <BaseSelect :label="$t('storege')" item-value="PK" item-text="TEXT" :lstData="storegeList" v-model="searchPara.storage" :text_all="$t('all')" />
    </v-col>
    <v-col lg="2" cols="12">
      <BaseInput :label="$t('item_name')" v-model="searchPara.item_name" class="mr-3" />
    </v-col>
    <v-col lg="2" cols="12" class="d-flex">
      <BaseCheckbox v-model="searchPara.location_yn" true-value="Y" false-value="N" />
      <BaseInput :label="$t('location')" v-model="searchPara.location" class="w-100 mr-3" />
    </v-col>
    <v-col lg="2" cols="12" class="d-flex">
      <BaseCheckbox v-model="searchPara.pallet_barcode_no_yn" true-value="Y" false-value="N" />
      <BaseInput :label="$t('pallet_barcode_no')" v-model="searchPara.pallet_barcode_no" class="w-100 mr-3" />
    </v-col>
    <v-col lg="2" cols="12" class="d-flex">
      <BaseCheckbox v-model="searchPara.lot_no_yn" true-value="Y" false-value="N" />
      <BaseInput :label="$t('lot_no')" v-model="searchPara.lot_no" class="w-100 mr-3" />
    </v-col>
    <v-col lg="1" cols="12" class="d-flex">
      <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="onSearch()" />
      <v-spacer></v-spacer>
      <!-- <BaseButton btn_type="text" :btn_color="!layoutType ? 'green' : null" :text_color="!layoutType ? 'white--text' : null" :btn_text="$t('list')" @onclick="layoutType = !layoutType" />
        <BaseButton btn_type="text" :btn_color="layoutType ? 'green' : null" :text_color="layoutType ? 'white--text' : null" :btn_text="$t('layout')" @onclick="layoutType = !layoutType" /> -->
      <v-spacer></v-spacer>
      <BaseButton btn_type="icon" :icon_type="!isMaximized ? 'wd_maximize' : 'wd_restore'" @onclick="maximizeScreen" />
    </v-col>
  </v-row>
  <v-row dense>
    <v-col lg="12" cols="12">
      <DataGridView ref="grdData" :header="headerList" sel_procedure="LG_SEL_MECA100_NOCACHE" :multiselect="true" :autoresize="true" :headertype="1" :filter_paras="filterPara01" :height="dataGridHeight" @cellDblClick="onDblClick01" />
    </v-col>
  </v-row>

  <locationStock ref="locationStock" :objSend="objSend"></locationStock>
</v-container>
</template>

<script>
import moment from "moment";
import locationStock from "@/components/dialog/LocationStockDialog";

export default {
  layout: "default",
  middleware: "user",
  components: {
    locationStock
  },
  data: () => ({
    objSend: {},
    currentDate: moment(new Date()).format("YYYYMMDD"),

    boolActive00: true,
    boolActive01: false,
    boolActive02: false,
    boolActive03: false,
    boolActive04: false,
    boolActive05: false,

    totalEAall: 0,
    totalPLTall: 0,
    objAuto: {
      EA: 0,
      PLT: 0,
    },
    objGent: {
      EA: 0,
      PLT: 0,
    },
    objJss: {
      EA: 0,
      PLT: 0,
    },
    objZf: {
      EA: 0,
      PLT: 0,
    },
    objOther: {
      EA: 0,
      PLT: 0,
    },

    isMaximized: false,
    inquiryType: "ALL",
    layoutType: true,
    headerList: [],
    storegeList: [],
    searchPara: {
      company: 22134,
      item_name: null,
      storage: '',
      location_yn: "N",
      location: null,
      pallet_barcode_no_yn: "N",
      pallet_barcode_no: null,
      lot_no_yn: "N",
      lot_no: null,
    },
  }),
  async created() {
    await this.initDataList();
    await this.initHeaderList();
  },
  watch: {
    "searchPara.location_yn"(val) {
      this.initHeaderList()
    },
    "searchPara.location_yn"(val) {
      this.initHeaderList()
    },
    "searchPara.lot_no_yn"(val) {
      this.initHeaderList()
    },
    "searchPara.storage"(val) {
      this.getData01()
    },
  },
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    dataGridHeight() {
      return this.formContainerHeight - 200;
    },
    filterPara01() {
      return [this.searchPara.company, this.searchPara.item_name, this.searchPara.storage, this.searchPara.location_yn, this.searchPara.location, this.searchPara.pallet_barcode_no_yn, this.searchPara.pallet_barcode_no, this.searchPara.lot_no_yn, this.searchPara.lot_no, this.inquiryType, ]
    }
  },
  mounted() {
    this.arrGetStock()
    // this.$refs.locationStock.dialogIsShow = true
  },

  beforeDestroy() {},
  methods: {
    onDblClick01(cell) {
      this.objSend = cell.data
      this.objSend.TLG_IN_WAREHOUSE_PK = this.searchPara.storage
      this.$refs.locationStock.dialogIsShow = true
    },
    async getData01() {
      const dsoGetStock = {
        type: "list",
        selpro: "LG_SEL_MECA100_NOCACHE",
        para: [this.searchPara.company, this.searchPara.item_name, this.searchPara.storage, this.searchPara.location_yn, this.searchPara.location, this.searchPara.pallet_barcode_no_yn, this.searchPara.pallet_barcode_no, this.searchPara.lot_no_yn, this.searchPara.lot_no, this.inquiryType],
      };
      const resGetStock = await this._dsoCall(dsoGetStock, "select", false);
      if (resGetStock.length > 0) {
        resGetStock.forEach(ee1 => {
          ee1.END_QTY = ee1.QTY
        });
        this.processStock(resGetStock)
      } else {
          this.objAuto.EA = 0;
          this.objGent.EA = 0;
          this.objJss.EA = 0;
          this.objZf.EA = 0;
          this.objOther.EA = 0;
          this.objAuto.PLT = 0;
          this.objGent.PLT = 0;
          this.objJss.PLT = 0;
          this.objZf.PLT = 0;
          this.objOther.PLT = 0;
          this.totalEAall = 0
          this.totalPLTall = 0
      }
    },
    processStock(resGetStock) {
      let totalEaAuto = 0
      let totalEaGent = 0
      let totalEaJss = 0
      let totalEaZf = 0
      let totalEaOther = 0
      let totalPltAuto = 0
      let totalPltGent = 0
      let totalPltJss = 0
      let totalPltZf = 0
      let totalPltOther = 0
      resGetStock.forEach(ee1 => {
        if (ee1.ITEM_NAME.indexOf("AUTO") > -1) {
          if (ee1.END_QTY == null) ee1.END_QTY = 0
          if (ee1.PALLET == null) ee1.PALLET = 0
          totalEaAuto += parseInt(ee1.END_QTY)
          totalPltAuto += parseInt(ee1.PALLET)
        }
        if (ee1.ITEM_NAME.indexOf("GENT") > -1) {
          if (ee1.END_QTY == null) ee1.END_QTY = 0
          if (ee1.PALLET == null) ee1.PALLET = 0
          totalEaGent += parseInt(ee1.END_QTY)
          totalPltGent += parseInt(ee1.PALLET)
        }
        if (ee1.ITEM_NAME.indexOf("JSS") > -1) {
          if (ee1.END_QTY == null) ee1.END_QTY = 0
          if (ee1.PALLET == null) ee1.PALLET = 0
          totalEaJss += parseInt(ee1.END_QTY)
          totalPltJss += parseInt(ee1.PALLET)
        }
        if (ee1.ITEM_NAME.indexOf("ZF") > -1) {
          if (ee1.END_QTY == null) ee1.END_QTY = 0
          if (ee1.PALLET == null) ee1.PALLET = 0
          totalEaZf += parseInt(ee1.END_QTY)
          totalPltZf += parseInt(ee1.PALLET)
        }
        if (ee1.ITEM_NAME.indexOf("AUTO") == -1 && ee1.ITEM_NAME.indexOf("GENT") == -1 && ee1.ITEM_NAME.indexOf("JSS") == -1 && ee1.ITEM_NAME.indexOf("ZF") == -1) {
          if (ee1.END_QTY == null) ee1.END_QTY = 0
          if (ee1.PALLET == null) ee1.PALLET = 0
          totalEaOther += parseInt(ee1.END_QTY)
          totalPltOther += parseInt(ee1.PALLET)
        }
      });
      this.objAuto.EA = totalEaAuto;
      this.objGent.EA = totalEaGent;
      this.objJss.EA = totalEaJss;
      this.objZf.EA = totalEaZf;
      this.objOther.EA = totalEaOther;
      this.objAuto.PLT = totalPltAuto;
      this.objGent.PLT = totalPltGent;
      this.objJss.PLT = totalPltJss;
      this.objZf.PLT = totalPltZf;
      this.objOther.PLT = totalPltOther;
      this.totalEAall = totalEaAuto + totalEaGent + totalEaJss + totalEaZf + totalEaOther
      this.totalPLTall = totalPltAuto + totalPltGent + totalPltJss + totalPltZf + totalPltOther
    },
    async arrGetStock() {
      const dsoGetStock = {
        type: "list",
        selpro: "LG_SEL_MECA100_NOCACHE",
        para: [this.searchPara.company, this.searchPara.item_name, this.searchPara.storage, this.searchPara.location_yn, this.searchPara.location, this.searchPara.pallet_barcode_no_yn, this.searchPara.pallet_barcode_no, this.searchPara.lot_no_yn, this.searchPara.lot_no, this.inquiryType],
      };
      const resGetStock = await this._dsoCall(dsoGetStock, "select", false);
      resGetStock.forEach(ee1 => {
          ee1.END_QTY = ee1.QTY
        });
      this.processStock(resGetStock)
    },
    maximizeScreen() {
      this.isMaximized = !this.isMaximized;
      if (this.isMaximized) {
        this.$nuxt.$emit('changeLayout', 'monitoring')
      } else {
        this.$nuxt.$emit('changeLayout', 'default')
      }
    },

    async getData() {
      await this.initHeaderList();
      await this.$refs.grdData.reRender();
      await this.$refs.grdData.loadData();
    },

    async onSearch() {
      this.getData();
      let that = this;
      setInterval(function () {
        that.getData();
      }, 1000 * 60 * 10); //1 minute
    },

    onClick(action) {
      switch (action) {
        case "IT00":
          this.boolActive00 = true;
          this.boolActive01 = false;
          this.boolActive02 = false;
          this.boolActive03 = false;
          this.boolActive04 = false;
          this.boolActive05 = false;
          this.inquiryType = "ALL";
          this.getData();
          break;
        case "IT01":
          this.boolActive00 = false;
          this.boolActive01 = true;
          this.boolActive02 = false;
          this.boolActive03 = false;
          this.boolActive04 = false;
          this.boolActive05 = false;
          this.inquiryType = "AUTO";
          this.getData();
          break;
        case "IT02":
          this.boolActive00 = false;
          this.boolActive01 = false;
          this.boolActive02 = true;
          this.boolActive03 = false;
          this.boolActive04 = false;
          this.boolActive05 = false;
          this.inquiryType = "GENT";
          this.getData();
          break;
        case "IT03":
          this.boolActive00 = false;
          this.boolActive01 = false;
          this.boolActive02 = false;
          this.boolActive03 = true;
          this.boolActive04 = false;
          this.boolActive05 = false;
          this.inquiryType = "JSS";
          this.getData();
          break;
        case "IT04":
          this.boolActive00 = false;
          this.boolActive01 = false;
          this.boolActive02 = false;
          this.boolActive03 = false;
          this.boolActive04 = true;
          this.boolActive05 = false;
          this.inquiryType = "ZF";
          this.getData();
          break;
        case "IT05":
          this.boolActive00 = false;
          this.boolActive01 = false;
          this.boolActive02 = false;
          this.boolActive03 = false;
          this.boolActive04 = false;
          this.boolActive05 = true;
          this.inquiryType = "OTHER";
          this.getData();
          break;
        default:
          break;
      }
    },

    async initDataList() {
      this.storegeList = await this._getWarehouseByGroup('46');
    },

    async initHeaderList() {
      this.headerList = [
      { dataField: "SEQ", caption: "No", alignment: "center", allowMerge: true, }, 
      { dataField: "TLG_IT_ITEM_PK", caption: "TLG_IT_ITEM_PK", alignment: "left", allowMerge: true, visible: false, }, 
      { dataField: "ITEM_CODE", caption: "item_code", alignment: "left", allowMerge: true, }, 
      { dataField: "ITEM_NAME", caption: "item_name", alignment: "left", allowMerge: true, }, 
      { dataField: "UOM", caption: "uom", alignment: "center", allowMerge: true, }, 
      { dataField: "PALLET_QTY", caption: "pallet_qty", dataType: "number", allowMerge: true, }, 
      { dataField: "STOCK_QTY", caption: "qty", alignment: "right", dataType: "number", allowMerge: true, }, 
      { dataField: "STORAGE", caption: "storage", allowMerge: true, }, 
      { dataField: "LOCATION", caption: "location", visible: this.searchPara.location_yn == "Y", }, 
      { dataField: "QTY", caption: "qty", dataType: "number", }, 
      { dataField: "PALLET_SEQ", caption: "pallet_barcode_no", alignment: "center", visible: this.searchPara.pallet_barcode_no_yn == "Y", }, 
      { dataField: "LOT_NO", caption: "lot_no", alignment: "left", visible: this.searchPara.lot_no_yn == "Y", },
      ];
    },
  },
};
</script>

<style>
</style>
