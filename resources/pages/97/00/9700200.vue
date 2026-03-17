<template>
<v-container fluid v-resize="onResize" class="pa-2">
  <v-row dense>
    <v-col md="4">
      <v-row dense>
        <v-col md="4">
          <BaseDatePicker :label="$t('date_from')" v-model="txtFromDate" start />
        </v-col>
        <v-col md="4">
          <BaseDatePicker :label="$t('date_to')" v-model="txtToDate" today />
        </v-col>
        <v-col md="1"> </v-col>
      </v-row>
      <v-row dense>
        <v-col md="4">
          <BaseSelect item-value="CODE" item-text="NAME" :label="$t('category')" :lstData="lstFormType" v-model="itemFormType" />
        </v-col>
        <v-col md="4">
          <BaseInput :label="$t('req_no')" v-model="txtReqNo" @keyPressEnter="onClickA('search')" />
        </v-col>
        <v-col md="1"> </v-col>
      </v-row>
      <v-row dense>
        <v-col md="4">
          <BaseInput :label="$t('item_cd_nm')" v-model="txtItemNM" @keyPressEnter="onClickA('search')" />
        </v-col>
        <v-col md="4">
          <BaseInput :label="$t('lot_no')" v-model="txtLotNo" @keyPressEnter="onClickA('search')" />
        </v-col>
        <v-col md="1"> </v-col>
        <v-col md="2">
          <div class="d-flex justify-center">
            <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClickA('search')" />
          </div>
        </v-col>
      </v-row>
      <v-row dense>
        <BaseGridView column-resizing-mode="widget" ref="grdS" :setting="true" :multiselect="true" :height="heightGrdS" :header="headerGrdS" sel_procedure="LG_SEL_9700200_1_NOCACHE" :filter_paras="[
              this.txtReqNo,
              this.itemFormType,
              this.txtFromDate,
              this.txtToDate,
              this.txtItemNM,
              this.itemGrpItem,
              this.txtLotNo,
            ]" @cellClick="onClickCell">
        </BaseGridView>
      </v-row>
    </v-col>
    <v-col md="8">
      <v-row dense>
        <v-col md="4">
          <BaseInput :label="$t('business_partner')" v-model="txtBusPartner" readonly>
            <template v-slot:append>
              <BaseButton icon_type="find" onlyIcon @onclick="onShowPartner()" />
              <BaseButton icon_type="clear" onlyIcon @onclick="(txtBusPartner = ''), (txtBusPartnerPK = '')" />
            </template>
          </BaseInput>
        </v-col>
        <v-col md="2">
          <BaseInput :label="$t('alias_business_partner')" v-model="txtAliasBusPartner" @keyPressEnter="onClickA('')" />
        </v-col>
        <v-col md="2">
          <BaseDatePicker :label="$t('req_dt')" v-model="objReceive.REQ_DT" readonly />
        </v-col>
        <v-col md="2">
          <BaseInput :label="$t('print_date')" v-model="txtPrintDate" readonly />
        </v-col>
      </v-row>
      <v-row dense>
        <v-col md="4">
          <BaseInput :label="$t('item_code')" v-model="objReceive.ITEM_CODE" @keyPressEnter="onClickA('')" readonly />
        </v-col>
        <v-col md="3">
          <BaseInput :label="$t('alias_item_code')" v-model="txtAliasItemCode" @keyPressEnter="onClickA('')" />
        </v-col>
        <v-col md="1">
          <BaseInput :label="$t('uom')" v-model="objReceive.UOM" @keyPressEnter="onClickA('')" readonly />
        </v-col>
        <v-col md="2">
          <BaseDatePicker :label="$t('ship_date')" v-model="txtShipDate" />
        </v-col>
      </v-row>
      <v-row dense>
        <v-col md="4">
          <BaseInput :label="$t('category')" v-model="objReceive.FORM_TYPE" @keyPressEnter="onClickA('')" readonly />
        </v-col>
        <v-col md="2">
          <BaseInput :label="$t('lot_no')" v-model="objReceive.LOTNO" @keyPressEnter="onClickA('')" readonly />
        </v-col>
        <v-col md="2">
          <BaseInput :label="$t('lot_qty')" v-model="objReceive.LOT_QTY" @keyPressEnter="onClickA('')" />
        </v-col>
      </v-row>
      <v-row dense>
        <v-col md="4">
          <BaseInput :label="$t('remark')" v-model="objReceive.REMARK" />
          <!-- <BaseTextarea :label="$t('remark')" rows="2" v-model="objReceive.REMARK" /> -->
        </v-col>
        <v-col md="2">
          <BaseSelect item-value="CODE" item-text="NAME" :label="$t('language')" :lstData="lstLang" v-model="itemLang" disableSearch />
        </v-col>
        <v-col md="2">
          <BaseInput :label="$t('quantity_printing')" v-model="txtPrintQty" />
        </v-col>
        <v-col md="3">
          <div class="d-flex justify-center">
            <!-- <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClickA('search_detail')" /> -->
            <BaseButton icon_type="excel" :btn_text="$t('excel')" :disabled="isProcessing" @onclick="onClickA('excel')" />
            <BaseButton icon_type="pdf" :btn_text="$t('pdf')" :disabled="isProcessing" @onclick="onClickA('pdf')" />
          </div>
        </v-col>
      </v-row>
      <v-row dense>
        <BaseGridView column-resizing-mode="widget" ref="grdD" :setting="true" :multiselect="true" :height="heightGrdD" :header="headerGrdD" sel_procedure="" :filter_paras="[]">
        </BaseGridView>
      </v-row>
    </v-col>
  </v-row>

  <businessPartnerDialog ref="businessPartnerDialog01" @callBackData="receiveData01" :objSend="objSend"></businessPartnerDialog>
</v-container>
</template>

<script>
import businessPartnerDialog from "@/components/dialog/PartnerDialogKPX";

export default {
  layout: "default",
  middleware: "user",
  props: ["paras"],

  components: {
    businessPartnerDialog,
  },

  data: () => ({
    typeSite:'',
    agreePrint: false,
    objSend:{
      TLG_IT_ITEM_PK: null
    },
    txtBusPartnerPK: "",
    txtPrintQty: 1,
    certificate: "",
    itemLang: "",
    lstLang: [{
        CODE: "ENG",
        NAME: "English",
      },
      {
        CODE: "VIE",
        NAME: "Việt Nam",
      },
      {
        CODE: "KOR",
        NAME: "한국어",
      },
    ],
    txtShipDate: "",
    txtBusPartner: "",
    txtAliasBusPartner: "",
    txtPrintDate: "" + new Date().getFullYear() + "" + (new Date().getMonth() + 1),
    txtAliasItemCode: "",
    headerGrdD: [],
    objReceive: {},
    txtLotNo: "",
    itemCom: "",
    txtReqNo: "",
    txtFromDate: "",
    txtToDate: "",
    lstGrpItem: [],
    itemGrpItem: "",
    txtItemNM: "",
    lstFormType: [
      {
        CODE: "PROD_WI_INSPECT",
        NAME: "PROD_WI_INSPECT",
      },
      {
        CODE: "EXPIRED_INSPECT",
        NAME: "EXPIRED_INSPECT",
      },
      {
        CODE: "STOCK_INSPECT",
        NAME: "STOCK_INSPECT",
      },
      {
        CODE: "DELIVERY_INSPECT",
        NAME: "DELIVERY_INSPECT",
      },
    ],
    itemFormType: "",
    headerGrdS: [],
  }),

  async created() {
    await this.getDataList();
    this.initHeader();
    const dso = {
      type: "list",
      selpro: "LG_RPT_BASIC_INFO_3",
      para: [this.user.USER_ID, this.user.TCO_COMPANY_PK],
    };
    const result = await this._dsoCall(dso, "select", false);
    if (result.length > 0) {
			if (result[0].PARTNER_NAME.indexOf('LOTTE GLOBAL LOGISTICS') == 13) {
				this.typeSite = "LGL"
			};
      if (result[0].PARTNER_NAME.indexOf('KPX') == 0) {
        this.typeSite = "KPX"
      };
      if (result[0].PARTNER_NAME.indexOf('OT MOTOR') == 0) {
        this.typeSite = "OT MOTOR"
      };
      if (result[0].PARTNER_NAME.indexOf('ILSHIN') > -1) {
        this.typeSite = "ILSHIN"
      };
      if (result[0].PARTNER_NAME.indexOf('WEBCASH GENUWIN') > -1) {
        this.typeSite = "WEBCASH"
      };
      if (result[0].PARTNER_NAME.indexOf('SAMBU') == 13) {
        this.typeSite = "SAMBU"
      };
    }
  },

  watch: {
    itemLang(val) {
      this.loadDataGrdD();
    },
    txtBusPartnerPK(val) {
      this.loadDataGrdD();
    },
  },

  mounted() {},

  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    heightGrdS() {
      if (this.windowHeight <= 768) {
        return this.windowHeight * 0.35;
      } else {
        return this.windowHeight * 0.78;
      }
    },
    heightGrdD() {
      if (this.windowHeight <= 768) {
        return this.windowHeight * 0.38;
      } else {
        return this.windowHeight * 0.72;
      }
    },
  },

  methods: {
    checkValidation(report_type) {
      if (this.agreePrint) {
        let check = true;
        if (
          this.txtBusPartner.length == 0 &&
          this.txtAliasBusPartner.length == 0
        ) {
          check = false;
        }
        if (check) {
          let titleErr = "inspection_not_pass"
          let titleErrMsg = "inspection_not_pass_please_check_again"
          let arrPassYn = this.$refs.grdD.getDataSource()
          if (arrPassYn.length > 0) {
            arrPassYn.forEach(ee1 => {
              if (ee1.PASS_YN == false) {
                check = false
              }
            });
          } else {
            titleErr = "no_data_to_print"
            titleErrMsg = "no_data_to_print"
            check = false
          }
          if (check) {
            this.exportExcel(report_type);
          } else {
            this.showNotification( "warning", this.$t(titleErr), this.$t( titleErrMsg ), 3000 );
          }
        } else {
          this.showNotification( "warning", this.$t("please_choose_business_partner"), this.$t( "please_choose_business_partner_or_input_alias_business_partner" ), 3000 );
        }
      } else {
        this.showNotification( "warning", this.$t("item_has_expired"), this.$t( "item_has_expired_please_check_at_stock_in_or_expired_inspection" ), 5000 );
      }
    },
    async loadDataGrdD() {
      const dsoGrdD = {
        type: "list",
        selpro: "LG_SEL_9700200_POPUP_1_NOCACHE",
        para: [ this.objReceive.PK, this.itemLang, this.itemFormType, this.txtBusPartnerPK, this.objReceive.TLG_IT_ITEM_PK, ],
      };
      let resGrdD = await this._dsoCall(dsoGrdD, "select", false);
      if (resGrdD != null && resGrdD != undefined && resGrdD.length > 0) {
        resGrdD.forEach((ee1) => {
          ee1.MIN_VALUE = ee1.MIN_VALUE == null ? "" : Math.round(ee1.MIN_VALUE * 100000) / 100000;
          ee1.MAX_VALUE = ee1.MAX_VALUE == null ? "" : Math.round(ee1.MAX_VALUE * 100000) / 100000;
        });
        this.$refs.grdD.setDataSource(resGrdD);
      } else {
        this.$refs.grdD.setDataSource([]);
      }
    },
    receiveData01(data) {
      this.txtBusPartner = data.PARTNER_NAME;
      this.txtBusPartnerPK = data.PK;
    },
    onShowPartner() {
      this.$refs.businessPartnerDialog01.dialogIsShow = true;
    },
    async checkExpiredDateItem() {
      let lotNo = this.objReceive.LOTNO
      if (this.itemFormType == "DELIVERY_INSPECT") {
        lotNo = this.objReceive.LOT_NO_INCOM_D
      }
      const dso = {
        type: 'process',
        updpro: 'LG_PRO_9700200_3',
        para: [this.objReceive.TLG_IT_ITEM_PK, lotNo],
      }
      const result = await this._dsoCall(dso, 'process', false)
      if (result[0].STATUS == "Y") {
        // in
        this.agreePrint = true
      } else {
        // khong in
        this.agreePrint = false
      }
    },
    onClickCell(cell) {
      if (this.objReceive.PK != cell.data.PK) {
        const year = new Date().getFullYear().toString();
        let month = (new Date().getMonth() + 1).toString();
        if (month.length == 1) {
          month = "0" + month;
        }
        let day = (new Date().getDate()).toString();
        if (day.length == 1) {
          day = "0" + day;
        }
        this.txtPrintDate = year + month + day;
        this.txtPrintQty = 1;
        this.objReceive = cell.data;
        this.objSend.TLG_IT_ITEM_PK = cell.data.TLG_IT_ITEM_PK;
        this.loadDataGrdD();
        this.checkExpiredDateItem()
      }
    },
    async setCOALog() {
      let resultDate = this.objReceive.REQ_DT;
      let cOAIssueDate = this.txtPrintDate;
      const dso = {
        type: "process",
        updpro: "LG_PRO_9700200_1",
        para: [ "i", resultDate, cOAIssueDate, this.objReceive.REQ_NO, this.objReceive.ITEM_PK, this.objReceive.LOTNO, this.objReceive.FORM_TYPE, this.txtPrintQty, ],
      };
      const result = await this._dsoCall(dso, "process", false);
    },
    async exportExcel(report_type) {
      let report = ""
      switch (this.typeSite) {
        case 'KPX':
          let txtPartner = this.txtBusPartner;
          if (txtPartner == null) {
            txtPartner = "";
          }
          if (txtPartner.length == 0) {
            txtPartner = this.txtAliasBusPartner;
          }
          let itemCode = this.txtAliasItemCode;
          if (itemCode == null) {
            itemCode = "";
          }
          if (itemCode.length == 0) {
            itemCode = this.objReceive.ITEM_CODE;
          }
          this.setCOALog();
          report = "rpt_9700200_1_KPX";
          try {
            this._ExcelSaveAs(
              await this.$axios.$get("/dso/makereport", {
                responseType: "blob",
                params: {
                  template: "report/97/00/" + report + ".xlsx",
                  excel: JSON.stringify([{
                    sheet: 1,
                    insertRange: [{
                      range: "A6:K37",
                      proc: "LG_RPT_9700200_3_NOCACHE",
                      params: [ txtPartner, this.objReceive.REQ_DATE, this.txtPrint, itemCode, this.objReceive.UOM, this.txtShipDate, this.objReceive.FORM_TYPE, this.objReceive.LOTNO, this.objReceive.LOT_QTY, this.objReceive.REMARK, this.itemLang, this.objReceive.ITEM_PK, this.certificate, ],
                    },
                    ],
                    insertRows: [{
                      startRow: 14,
                      proc: "LG_RPT_9700200_2_NOCACHE",
                      params: [ this.objReceive.PK, this.itemLang, this.objReceive.FORM_TYPE, this.txtBusPartnerPK, ],
                    },],
                  },]),
                  convert: report_type,
                },
              }),
              'COA Print ' + parseInt(Math.random()*1000) + "." + report_type
            );
            this.saveQtyPrint()
          } catch (e) {
            this.showNotification("danger", this.$t("fail_to_export_report"), "", 4000);
          }
          break;
        case 'WEBCASH':
          report = "rpt_9700200_1_SAMBU";
          try {
            this._ExcelSaveAs(
              await this.$axios.$get("/dso/makereport", {
                responseType: "blob",
                params: {
                  template: "report/97/00/" + report + ".xlsx",
                  excel: JSON.stringify([{
                    sheet: 1,
                    insertRange: [{
                      range: "A6:K37",
                      proc: "LG_RPT_9700200_3_NOCACHE",
                      params: [ this.txtBusPartner, this.objReceive.REQ_DATE, this.txtPrint, this.objReceive.ITEM_CODE, this.objReceive.UOM, this.txtShipDate, this.objReceive.FORM_TYPE, this.objReceive.LOTNO, this.objReceive.LOT_QTY, this.objReceive.REMARK, this.itemLang, this.objReceive.ITEM_PK, this.certificate, ],
                    },
                    ],
                    insertRows: [{
                      startRow: 14,
                      proc: "LG_RPT_9700200_2_NOCACHE",
                      params: [
                        this.objReceive.PK,
                        this.itemLang,
                        this.objReceive.FORM_TYPE,
                        this.txtBusPartnerPK,
                      ],
                    },],
                  },]),
                  convert: report_type,
                },
              }),
              'COA Print ' + parseInt(Math.random()*1000) + "." + report_type
            );
            // this.saveQtyPrint()
          } catch (e) {
            this.showNotification("danger", this.$t("fail_to_export_report"), "", 4000);
          }
          break;

        default:
          break;
      }
      
    },
    async saveQtyPrint(){
      const dso = {
        type: 'process',
        updpro: 'LG_PRO_9700200_2',
        para: [this.itemFormType, this.objReceive.PK, this.txtPrintQty],
      }
      const result = await this._dsoCall(dso, 'process', false)
    },
    clearInfoMaster() {
      this.objReceive.PK = 0;
      this.objReceive.REQ_DATE = "";
      this.objReceive.REQ_DT = "";
      this.objReceive.ITEM_CODE = "";
      this.objReceive.UOM = "";
      this.objReceive.FORM_TYPE = "";
      this.objReceive.LOTNO = "";
      this.objReceive.LOT_QTY = 0;
      this.objReceive.REMARK = "";
      this.txtBusPartner = "";
      this.txtBusPartnerPK = "";
      this.txtAliasBusPartner = "";
      this.txtPrintDate = "";
      this.txtAliasItemCode = "";
      this.txtShipDate = "";
      this.txtPrintQty = 1;
    },
    onClickA(action) {
      switch (action) {
        case "search":
          this.clearInfoMaster();
          this.$refs.grdD.Clear();
          this.$refs.grdS.loadData();
          break;
        case "search_detail":
          this.loadDataGrdD()
          break;
        case "excel":
          if (this.objReceive != null) {
            this.checkValidation("xlsx");
          } else {
            this.showNotification( "warning", this.$t("please_choose_one_item"), "", 3000 );
          }
          break;
        case "pdf":
          if (this.objReceive != null) {
            this.checkValidation("pdf");
          } else {
            this.showNotification( "warning", this.$t("please_choose_one_item"), "", 3000 );
          }
          break;
      }
    },
    async getDataList() {
      const dsoGrpItem = {
        type: "list",
        selpro: "LG_LST_FREEITEM_DIALOG",
        para: ["ITEMGRP", this.selCompany, this.user.PK, ""],
      };
      const resGrpItem = await this._dsoCall(dsoGrpItem, "select", false);
      if (resGrpItem) {
        this.lstGrpItem = resGrpItem;
      }
    },
    initHeader() {
      this.headerGrdS = [
        { dataField: "PK", caption: this.$t("pk"), width: 120, allowEditing: false, hidden: true, }, 
        { dataField: "SEQ", caption: this.$t("seq"), width: "auto", allowEditing: false, hidden: false, }, 
        { dataField: "REQ_DATE", caption: this.$t("req_date"), width: 120, allowEditing: false, hidden: false, dataType: "date", }, 
        { dataField: "FORM_TYPE", caption: this.$t("category"), width: 120, allowEditing: false, hidden: false, }, 
        { dataField: "REQ_NO", caption: this.$t("req_no"), width: 120, allowEditing: false, hidden: false, }, 
        { dataField: "ITEM_CODE", caption: this.$t("item_code"), width: 120, allowEditing: false, hidden: false, }, 
        { dataField: "LOTNO", caption: this.$t("lotno"), width: 120, allowEditing: false, hidden: false, }, 
        { dataField: "LOT_NO_INCOM_D", caption: this.$t("lot_no_incom_d"), width: 120, allowEditing: false, hidden: true, }, 
        { dataField: "QTY_PRINT", caption: this.$t("qty_print"), width: 120, allowEditing: false, hidden: false, }, 
        { dataField: "INSPECT_NO", caption: this.$t("inspect_no"), width: 120, allowEditing: false, hidden: true, }, 
        { dataField: "TLG_INSPECT_REQ_M_PK", caption: this.$t("tlg_inspect_req_m_pk"), width: 120, allowEditing: false, hidden: true, }, 
        { dataField: "ITEM_PK", caption: this.$t("item_pk"), width: 120, allowEditing: false, hidden: true, },
        { dataField: "ITEM_NAME", caption: this.$t("item_name"), width: 120, allowEditing: false, hidden: true, }, 
        { dataField: "GRP_CD", caption: this.$t("grp_code"), width: 120, allowEditing: false, hidden: true, }, 
        { dataField: "CUSTOMER_PK", caption: this.$t("customer_pk"), width: 120, allowEditing: false, hidden: true, }, 
        { dataField: "INSPECTOR_PK", caption: this.$t("inspector_pk"), width: 120, allowEditing: false, hidden: true, },
        { dataField: "STATUS_NM", caption: this.$t("status"), width: 120, allowEditing: false, hidden: true, }, 
        { dataField: "REMARK", caption: this.$t("remark"), width: 120, allowEditing: false, hidden: true, }, 
        { dataField: "INCOME_DT", caption: this.$t("income_dt"), width: 120, allowEditing: false, hidden: true, }, 
        { dataField: "LOT_QTY", caption: this.$t("lot_qty"), width: 120, allowEditing: false, hidden: true, dataType: "number", formatFloat: 0, }, 
        { dataField: "TLG_ST_INCOME_M_PK", caption: this.$t("tlg_st_income_m_pk"), width: 120, allowEditing: false, hidden: true, },
        { dataField: "INCOME_NO", caption: this.$t("income_no"), width: 120, allowEditing: false, hidden: true, }, 
        { dataField: "PASS_QTY", caption: this.$t("pass_qty"), width: 120, allowEditing: false, hidden: true, }, 
        { dataField: "FAILD_QTY", caption: this.$t("faild_qty"), width: 120, allowEditing: false, hidden: true, }, 
        { dataField: "TLG_IN_WAREHOUSE_PK_TRANS", caption: this.$t("tlg_in_warehouse_pk_trans"), width: 120, allowEditing: false, hidden: true, }, 
        { dataField: "TLG_IN_WAREHOUSE_PK_INCOME", caption: this.$t("tlg_in_warehouse_pk_income"), width: 120, allowEditing: false, hidden: true, }, 
        { dataField: "INSPECT_DT", caption: this.$t("inspect_dt"), width: 120, allowEditing: false, hidden: true, dataType: "date", }, 
        { dataField: "INSPECT_TIME", caption: this.$t("inspect_time"), width: 120, allowEditing: false, hidden: true, }, 
        { dataField: "PROD_WI_DT", caption: this.$t("prod_wi_dt"), width: 120, allowEditing: false, hidden: true, dataType: "date", }, 
        { dataField: "PROD_WI_NO", caption: this.$t("prod_wi_no"), width: 120, allowEditing: false, hidden: true, }, 
        { dataField: "FINAL_RESULT", caption: this.$t("final_result"), width: 120, allowEditing: false, hidden: true, }, 
        { dataField: "TLG_PRO_DAILY_INPUT_PK", caption: this.$t("tlg_pro_daily_input_pk"), width: 120, allowEditing: false, hidden: true, }, 
      ]; 
      
      this.headerGrdD = [
        { dataField: "SEQ", caption: this.$t("seq"), width: 120, allowEditing: false, hidden: false, }, 
        { dataField: "INS_TYPE_NM", caption: this.$t("ins_type_name"), width: 120, allowEditing: false, hidden: false,  }, 
        { dataField: "SPEC_NM_CONTENT", caption: this.$t("spec_nm_content"), width: 120, allowEditing: false, hidden: false, }, 
        { dataField: "SPEC_NM_METHOD", caption: this.$t("spec_nm_method"), width: 120, allowEditing: false, hidden: false, }, 
        { dataField: "MIN_VALUE", caption: this.$t("min_value"), width: 120, allowEditing: false, hidden: false, alignment: "right", }, 
        { dataField: "MAX_VALUE", caption: this.$t("max_value"), width: 120, allowEditing: false, hidden: false, alignment: "right", }, 
        { dataField: "SPEC_NM_UOM", caption: this.$t("spec_nm_uom"), width: 120, allowEditing: false, hidden: false, }, 
        { dataField: "REFERENCE", caption: this.$t("reference"), width: 120, allowEditing: false, hidden: false, }, 
        { dataField: "INSPECT_RESULT", caption: this.$t("inspect_result"), width: 120, allowEditing: false, hidden: false, }, 
        { dataField: "PASS_YN", caption: this.$t("pass_yn"), width: 120, allowEditing: false, hidden: false, dataType: "checkbox", }, 
        { dataField: "SPECIAL_PASS", caption: this.$t("special_pass"), width: 120, allowEditing: false, hidden: false, }, 
        { dataField: "REMARK", caption: this.$t("remark"), width: 120, allowEditing: false, hidden: false, },
      ];
    },
  },
};
</script>

<style>
</style>
