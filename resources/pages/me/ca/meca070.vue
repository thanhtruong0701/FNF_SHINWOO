<template>
<whmoni ref="wh" :heightWareHouse="_calculateHeight(formContainerHeight,10)" :headerstock="headerstock" :headerlist="headerlist" :headerDetail="headerDetail" :warehouseTitle="warehouseTitle" :masterpara1="[]" :masterpara2="[]" :detailpara1="[]" :detailpara2="[]" :masterproc03="masterproc1" :masterproc02="masterproc2" :detailproc1="detailproc1" :detailproc2="detailproc2" :storagePk="storagePk"></whmoni>
</template>


<script>
import moment from "moment";
import wh_moni from "@/components/part/me/ca/meca070_monitoring";
export default {
  layout: "default",
  middleware: "user",
  components: {
    whmoni: wh_moni,
  },
  data: () => ({
    headerstock: [],
    headerlist: [],
    headerDetail: [],
    warehouseTitle: "RAW MATERIAL",
    masterpara1: [],
    masterpara2: [],
    detailpara1: [],
    detailpara2: [],
    masterproc1: "LG_SEL_8050080_5",
    masterproc2: "LG_SEL_8050080_9_NOCACHE",
    detailproc1: "LG_SEL_8050080_10_NOCACHE",
    detailproc2: "LG_SEL_8050080_8_NOCACHE",
    storagePk: 228, //raw material (location parent name: RM Raw Material)
    currentDate: moment(new Date()).format("YYYYMMDD"),
  }),
  created() {
    this.createHeader();
    this.createHeader2();
  },
  watch: {},
  computed: {
  },
  mounted() {},

  beforeDestroy() {},
  methods: {
    createHeader() {
      this.headerstock = [
        { field: "INDEX", width: 50, title: "No", alignment: "center" }, 
        { field: "ITEM_CODE", width: 100, title: "item_code", alignment: "left", },
        { field: "ITEM_NAME", width: 250, title: "item_name", alignment: "left", },
        { field: "REVISION", width: 80, title: "revision", alignment: "center", }, 
        { field: "UOM", width: 80, title: "uom", alignment: "center" }, 
        { field: "LOT_NO", width: 150, title: "lot_no", alignment: "left" }, 
        { field: "STOCK_QTY", width: 120, title: "qty", alignment: "right", type: "number", summaryType: "sum", }, 
        { field: "PALLET_QTY", width: 80, title: "pallet_qty", type: "number", alignment: "right", summaryType: "sum", }, 
        { field: "LOC_COUNT", width: 80, title: "loc_count", type: "number", alignment: "right", summaryType: "sum", }, 
        { field: "PARTNER", width: 80, title: "partner", alignment: "left" },
      ];
      this.headerlist = [
        { field: "INDEX", width: 50, title: "No", alignment: "center" }, 
        { field: "LOT_NO", width: 150, title: "lot_no", alignment: "left" }, 
        { field: "REQ_NO", width: 150, title: "req_no", alignment: "left" }, 
        { field: "ITEM_CODE", width: 100, title: "item_code", alignment: "left", },
        { field: "ITEM_NAME", width: 250, title: "item_name", alignment: "left", },
        { field: "REVISION", width: 80, title: "revision", alignment: "center", }, 
        { field: "UOM", width: 80, title: "uom", alignment: "center" },  { field: "QTY", width: 120, title: "qty", alignment: "right", type: "number", summaryType: "sum", }, 
        { field: "PALLET_QTY", width: 80, title: "pallet_qty", type: "number", alignment: "right", summaryType: "sum", }, 
        { field: "LOC_QTY", width: 80, title: "loc_count", type: "number", alignment: "right", summaryType: "sum", }, 
        { field: "PARTNER", width: 80, title: "partner", alignment: "left" }, 
        { field: "STATUS", width: 80, title: "status", alignment: "left" },
      ];
    },
    async createHeader2() {
      this.headerDetail = [
        { field: "INDEX", width: 50, title: "No", alignment: "center" }, 
        { field: "LOCATION_ID", width: 150, title: "location", alignment: "left", },
        { field: "QTY", width: 100, title: "qty", type: "number", alignment: "right", summaryType: "sum", },
        { field: "BOX", width: 100, title: "box", alignment: "left" },
        { field: "BARCODE", width: 100, title: "pallet", alignment: "left" },
      ];
    },
  },
};
</script>

<style>
</style>
