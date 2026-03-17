<template>
<v-container fluid v-resize="onResize">
  <v-row dense>
      <v-col md="12">
        <v-card class="mb-2 pa-2">
          <v-row dense>
            <v-col md="2">
              <BaseDatePicker start :label="$t('invoice_date_from')" v-model="modelPacking.INVOICE_DATE_FROM"/>
            </v-col>
            <v-col md="2">
              <BaseDatePicker today :label="$t('invoice_date_to')" v-model="modelPacking.INVOICE_DATE_TO"/>
            </v-col>
            <v-col md="2">
              <BaseInput :label="$t('vendor')" v-model="modelPacking.VENDOR"/>
            </v-col>
            <v-col md="2">
              <BaseInput :label="$t('slip_no')" v-model="modelPacking.SLIP_NO"/>
            </v-col>
            <v-col md="2">
              <BaseInput :label="$t('container_no')" v-model="modelPacking.CONTAINER_NO"/>
            </v-col>
            <v-col md="2" class="d-flex justify-start">
              <BaseButton icon_type="search" @onclick="onAction('searchPacking')"/>
            </v-col>
          </v-row>
          <v-row dense>
            <v-col md="2">
              <BaseInput :label="$t('item')" v-model="modelPacking.ITEM"/>
            </v-col>
            <v-col md="2">
              <BaseInput :label="$t('invoice_no')" v-model="modelPacking.INV_NO"/>
            </v-col>
            <v-col md="2">
              <BaseInput :label="$t('packing_barcode')" v-model="modelPacking.PACKING_BARCODE"/>
            </v-col>
            <v-col md="2">
              <BaseInput :label="$t('actual_barcode')" v-model="modelPacking.ACTUAL_BARCODE"/>
            </v-col>
            <v-col md="2">
              <BaseSelect :label="$t('status')" v-model="modelPacking.STATUS" :lstData="dataPackingList.statusList" item-text="NM" item-value="CD" :text_all="$t('all')"/>
            </v-col>
            <v-col md="2" class="d-flex justify-start">
              <BaseButton icon_type="approve" @onclick="onAction('approvePacking')" :disabled="!modelPackingDetail.TLG_PO_DOC_D_PK || modelPackingDetail.SCAN_STATUS == 3"/>
              <BaseButton icon_type="cancel" @onclick="onAction('cancelPacking')" :disabled="!modelPackingDetail.TLG_PO_DOC_D_PK || modelPackingDetail.SCAN_STATUS != 3"/>
            </v-col>
          </v-row>
          <v-row dense>
            <v-col md="12">
              <DataGridView
                ref="grdPacking"
                :max_height="grdPackingHeight"
                :header="headerList.grdPacking"
                sel_procedure="LG_SEL_3010410_1_NOCACHE"
                :filter_paras="[
                  modelPacking.INVOICE_DATE_FROM,
                  modelPacking.INVOICE_DATE_TO,
                  modelPacking.VENDOR,
                  modelPacking.SLIP_NO,
                  modelPacking.CONTAINER_NO,
                  modelPacking.ITEM,
                  modelPacking.INV_NO,
                  modelPacking.PACKING_BARCODE,
                  modelPacking.ACTUAL_BARCODE,
                  modelPacking.STATUS
                ]"
                @cellClick="onAction('grdPackingClick')"
             />
            </v-col>
          </v-row>
          <v-row dense>
            <v-col md="2">
              <BaseInput :label="$t('packing_barcode')" v-model="modelPackingDetail.PACKING_BARCODE"/>
            </v-col>
            <v-col md="2">
              <BaseInput :label="$t('actual_barcode')" v-model="modelPackingDetail.ACTUAL_BARCODE"/>
            </v-col>
            <v-col md="2">
              <BaseSelect :label="$t('matching_status')" v-model="modelPackingDetail.MATCHING_STATUS" :lstData="dataPackingDetailList.matchingStatusList" item-text="NM" item-value="CD" :text_all="$t('all')"/>
            </v-col>
            <v-col md="6" class="d-flex justify-start">
              <BaseButton icon_type="search" @onclick="onAction('searchPackingDetail')"/>
              <v-spacer></v-spacer>
              <BaseButton icon_type="add" @onclick="onAction('addPackingDetail')" :disabled="!modelPackingDetail.TLG_PO_DOC_D_PK || modelPackingDetail.SCAN_STATUS == 3"/>
              <BaseButton icon_type="save" @onclick="onAction('savePackingDetail')" :disabled="!modelPackingDetail.TLG_PO_DOC_D_PK || modelPackingDetail.SCAN_STATUS == 3"/>
              <BaseButton icon_type="delete" @onclick="onAction('deletePackingDetail')" :disabled="!modelPackingDetail.TLG_PO_DOC_D_PK || modelPackingDetail.SCAN_STATUS == 3"/>
            </v-col>
          </v-row>
          <v-row dense>
            <v-col md="12">
              <DataGridView
                ref="grdPackingDetail"
                select_mode="MultipleHideBox"
                :max_height="grdPackingHeight"
                :header="headerList.grdPackingDetail"
                @row-updated="onRowUpdatePackingDetail"
                sel_procedure="LG_SEL_3010410_2_NOCACHE"
                upd_procedure="LG_UPD_3010410_2"
                :filter_paras="[
                  modelPackingDetail.TLG_PO_DOC_D_PK,
                  modelPackingDetail.PACKING_BARCODE,
                  modelPackingDetail.ACTUAL_BARCODE,
                  modelPackingDetail.MATCHING_STATUS
                ]"
                :update_paras="[
                  'TLG_PO_DOC_DD_PK',
                  'TLG_PO_DOC_DD_SCAN_PK',
                  'TLG_PO_DOC_D_PK',
                  'TLG_PA_PACKAGES_PK',
                  'PACK_ITEM_BC',
                  'ACTUAL_ITEM_BC',
                  'PACK_ITEM_BC_RAW',
                  'ACTUAL_ITEM_BC_RAW',
                  'GROSS_QTY',
                  'TARE_QTY',
                  'NET_QTY',
                  'STATUS',
                  'MATCHING_DESCRIPTION',
                  'MATCHING_DESCRIPTION_RAW'
                ]"
              />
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

  components: {
  },
  data: () => ({
    headerList:{
      grdPacking: [],
      grdPackingDetail: [],
    },
    dataPackingList:{
      statusList: [],
    },
    modelPacking: {
      INVOICE_DATE_FROM: null,
      INVOICE_DATE_TO: null,
      VENDOR: null,
      SLIP_NO: null,
      CONTAINER_NO: null,
      ITEM: null,
      INV_NO: null,
      PACKING_BARCODE: null,
      ACTUAL_BARCODE: null,
      STATUS: null,
    },
    dataPackingDetailList: {
      matchingStatusList: [],
    },
    modelPackingDetail: {
      TLG_PO_DOC_D_PK: null,
      SCAN_STATUS: null,
      PACKING_BARCODE: null,
      ACTUAL_BARCODE: null,
      MATCHING_STATUS: null,
    },
  }),
  async created() {
    await this.initDataList();
    await this.initHeaderList();
  },
  mounted() {
  },
  watch: {
  },
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    grdPackingHeight() {
      return this.windowHeight / 2 - 140;
    },
  },
  methods: {
    async onAction(pos) {
      switch(pos){
        case "searchPacking":
          this.modelPackingDetail.TLG_PO_DOC_D_PK = null;
          this.modelPackingDetail.SCAN_STATUS = null;
          await this.$refs.grdPacking.loadData();
          break;
        case "approvePacking":
          this.processPacking("APPROVE");
          break;
        case "cancelPacking":
          this.processPacking("CANCEL");
          break;
        case "grdPackingClick":
          this.modelPackingDetail.TLG_PO_DOC_D_PK = await this.$refs.grdPacking.selectedDatas[0].TLG_PO_DOC_D_PK;
          this.modelPackingDetail.SCAN_STATUS = await this.$refs.grdPacking.selectedDatas[0].SCAN_STATUS;
          await this.$refs.grdPackingDetail.loadData();
          break;
        case "searchPackingDetail":
          await this.$refs.grdPackingDetail.loadData();
          break;
        case "addPackingDetail":
          this.$refs.grdPackingDetail.addRowStruct({
            NO: this.$refs.grdPackingDetail.getDataSource().length + 1,
            TLG_PO_DOC_D_PK: this.modelPackingDetail.TLG_PO_DOC_D_PK,
          });
          break;
        case "savePackingDetail":
          let data = this.$refs.grdPackingDetail.dataList;
          for (let i = 0; i < data.length; i++) {
            switch (data[i]._rowstatus) {
              case "i":
                if (data[i].PACK_ITEM_BC && (!data[i].GROSS_QTY || !data[i].TARE_QTY || !data[i].NET_QTY)) {
                  this.showNotification("danger", this.$t("can_not_save"), this.$t("please_enter_the_gross_tare_and_net_qty_at_" + (i + 1)));
                  return;
                }
                break;
              case "u":
                if (!data[i].PACK_ITEM_BC_RAW && data[i].PACK_ITEM_BC && (!data[i].GROSS_QTY || !data[i].TARE_QTY || !data[i].NET_QTY)) {
                  this.showNotification("danger", this.$t("can_not_save"), this.$t("please_enter_the_gross_tare_and_net_qty_at_" + (i + 1)));
                  return;
                }
                break;
            }
          }
          await this.$refs.grdPackingDetail.saveData();
          break;
        case "deletePackingDetail":
          await this.$refs.grdPackingDetail.deleteRows();
          break;
      }
    },

    async processPacking(action){
      await this._dsoCall({
        type: "process",
        updpro: "LG_PRO_3010410_1",
        para: [action, this.modelPackingDetail.TLG_PO_DOC_D_PK]
      }, "process", false).then((res) => {
        if (res[0].STATUS_CODE == "00") {
          this.showNotification("success", this.$t(res[0].RTN_MSG));
          switch (action) {
            case "APPROVE":
              this.$refs.grdPacking.selectedDatas[0].SCAN_STATUS_NM = "Approve";
              this.$refs.grdPacking.selectedDatas[0].SCAN_STATUS = 3;
              this.modelPackingDetail.SCAN_STATUS = 3;
              break;
            case "CANCEL":
              this.$refs.grdPacking.selectedDatas[0].SCAN_STATUS_NM = "Cancel";
              this.$refs.grdPacking.selectedDatas[0].SCAN_STATUS = 4;
              this.modelPackingDetail.SCAN_STATUS = 4;
              break;
          }
        }
        else{
          this.showNotification("danger", this.$t(res[0].RTN_MSG));
        }
      });
    },

    onRowUpdatePackingDetail({data}){
      console.log(data);
      if (data.STATUS_NAME == "Ok") {
        if (data.PACK_ITEM_BC != data.PACK_ITEM_BC_RAW || data.ACTUAL_ITEM_BC != data.ACTUAL_ITEM_BC_RAW || data.GROSS_QTY != data.GROSS_QTY_RAW || data.TARE_QTY != data.TARE_QTY_RAW || data.NET_QTY != data.NET_QTY_RAW) {
          data.PACK_ITEM_BC = data.PACK_ITEM_BC_RAW;
          data.ACTUAL_ITEM_BC = data.ACTUAL_ITEM_BC_RAW;
          data.GROSS_QTY = data.GROSS_QTY_RAW;
          data.TARE_QTY = data.TARE_QTY_RAW;
          data.NET_QTY = data.NET_QTY_RAW;
        }

        if (data.MATCHING_DESCRIPTION == data.MATCHING_DESCRIPTION_RAW) {
          data._rowstatus = null;
        }
      }
    },

    async initHeaderList(){
      this.headerList.grdPacking = 
      [
        {
          dataField: "NO",
          caption: this.$t("no"),
          allowEditing: false,
        },
        {
          dataField: "PARTNER_NAME",
          caption: this.$t("vendor"),
          allowEditing: false,
        },
        {
          dataField: "ITEM_NAME",
          caption: this.$t("item"),
          allowEditing: false,
        },
        {
          dataField: "INV_NO",
          caption: this.$t("invoice_no"),
          allowEditing: false,
        },
        {
          dataField: "SLIP_NO",
          caption: this.$t("slip_no"),
          allowEditing: false,
        },
        {
          dataField: "SLIP_DATE",
          caption: this.$t("invoice_date"),
          allowEditing: false,
          dataType: "date",
          format: this.curLang.DATE_FORMAT,
        },
        {
          dataField: "CONTAINER_NO",
          caption: this.$t("cont_no"),
          allowEditing: false,
        },
        {
          dataField: "SCAN_STATUS_NM",
          caption: this.$t("status"),
          allowEditing: false,
        },
        {
          dataField: "BALE_QTY",
          caption: this.$t("qty_of_packing_barcode"),
          allowEditing: false,
        },
        {
          dataField: "SCAN_QTY",
          caption: this.$t("qty_of_actual_barcode"),
          allowEditing: false,
        },
        {
          dataField: "NET_QTY",
          caption: this.$t("packing_kg"),
          allowEditing: false,
        },
        {
          dataField: "MATCHING_RATE",
          caption: this.$t("matching_rate"),
          allowEditing: false,
          alignment: "right",
        },
      ];
      this.headerList.grdPackingDetail = 
      [
        {
          dataField: "NO",
          caption: this.$t("no"),
          allowEditing: false,
        },
        {
          dataField: "PACK_ITEM_BC",
          caption: this.$t("pack_barcode"),
          allowEditing: true,
        },
        {
          dataField: "ACTUAL_ITEM_BC",
          caption: this.$t("actual_barcode"),
          allowEditing: true,
        },
        {
          dataField: "GROSS_QTY",
          caption: this.$t("gross"),
          dataType: "number",
          formatFloat: 2,
        },
        {
          dataField: "TARE_QTY",
          caption: this.$t("tare"),
          dataType: "number",
          formatFloat: 2,
        },
        {
          dataField: "NET_QTY",
          caption: this.$t("net"),
          dataType: "number",
          formatFloat: 2,
        },
        {
          dataField: "STATUS_NAME",
          caption: this.$t("status"),
          allowEditing: false,
        },
        {
          dataField: "MATCHING_DESCRIPTION",
          caption: this.$t("remark"),
          allowEditing: true,
        },
        {
          dataField: "PACK_MOD_BY",
          caption: this.$t("pack_mod_by"),
          allowEditing: false,
        },
        {
          dataField: "ACTUAL_MOD_BY",
          caption: this.$t("actual_mod_by"),
          allowEditing: false,
        },
      ];
    },

    async initDataList(){
      this.dataPackingList.statusList = [{CD: 1, NM: this.$t("waiting") }, {CD: 3, NM: this.$t("approve") }, {CD: 4, NM: this.$t("cancel") }]
      this.dataPackingDetailList.matchingStatusList = [{CD: 1, NM: this.$t("ok") }, {CD: 2, NM: this.$t("add") }, {CD: 3, NM: this.$t("miss") }]
    },
  },
};
</script>
