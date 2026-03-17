
<template>
  <DefaultLayout
    ref="masterLayout"
    :title-detail="$t('di')"
  >
    <template v-slot:dashboard>
      <Col16Layout offset-lg="1">
        <BaseCardLabel :title="$t('today')">
          <template v-slot:append>
            <BaseDatePicker v-model="dashboard.TODAY" default readonly>
            </BaseDatePicker>
          </template>
        </BaseCardLabel>
      </Col16Layout>
      <Col16Layout>
        <BaseCardLabel :title="$t('do')" :value="dashboard.L_NUM_OF_DO" />
      </Col16Layout>
      <Col16Layout>
        <BaseCardLabel :title="$t('di')" :value="dashboard.L_NUM_OF_DI" />
      </Col16Layout>
      <Col16Layout>
        <BaseCardLabel
          :title="$t('picking')"
          :value="dashboard.L_NUM_OF_PICKING"
        />
      </Col16Layout>
      <Col16Layout>
        <BaseCardLabel
          :title="$t('out_completion')"
          :value="dashboard.L_NUM_OF_COMPLETE"
        />
      </Col16Layout>
    </template>
    <template v-slot:masterAction>
      <v-row :disabled="isProcessing">
        <v-spacer></v-spacer>
        <BaseButton
          icon_type="search"
          :btn_text="$t('search')"
          @onclick="masterSearch"
        />
        <BaseButton
          icon_type="add_new"
          :btn_text="$t('add_new')"
          @onclick="masterAddNew"
        />
        <BaseButton
          icon_type="update"
          :btn_text="$t('update')"
          @onclick="masterUpdate"
        />
        <BaseButton
          icon_type="print"
          :btn_text="$t('print')"
          @onclick="onPrint(1)"
        />    
        <v-col md="2"  class="py-0">
          <BaseSelect
            :label="$t('list_report')"
            v-model="fReports"
            :lstData="lstReportList"
            item-text="NAME"
            item-value="CODE"           
          />
        </v-col>
      </v-row>
    </template>
    <template v-slot:masterFillter>
      <v-row :disabled="isProcessing">
        <Col26Layout>
          <BaseSelect
            :label="$t('company')"
            v-model="fCompanyPK"
            :lstData="lstCompany"
            item-text="TEXT"
            item-value="PK"
          />
        </Col26Layout>
        <Col16Layout>
          <BaseSelect
            :label="$t('biz_center')"
            v-model="fBizCenterPK"
            :lstData="lstBiz"
            item-text="TEXT"
            item-value="PK"
          />
        </Col16Layout>

        <Col16Layout>
          <BaseInput v-model="fDI_NO" :label="$t('di_no')" @keyPressEnter="masterSearch"/>
        </Col16Layout>
        <Col16Layout>
          <BaseInput v-model="fDO_NO" :label="$t('do_no')" @keyPressEnter="masterSearch"/>
        </Col16Layout>
        <Col16Layout>
          <BaseInput v-model="fBL_NO" :label="$t('bl_no')" @keyPressEnter="masterSearch"/>
        </Col16Layout>
        <Col16Layout>
          <BaseDatePicker :label="$t('di_date_from')" v-model="fDI_DATE_FROM" default />
        </Col16Layout>
        <Col16Layout>
          <BaseDatePicker :label="$t('di_date_to')" v-model="fDI_DATE_TO" default />
        </Col16Layout>
        <Col16Layout>
          <BaseInput v-model="fConsignor" :label="$t('consignor')" @keyPressEnter="masterSearch"/>
        </Col16Layout>
        <Col16Layout>
          <BaseSelect
            :label="$t('origin')"
            v-model="fORIGIN"
            :lstData="lstOrigin"
            item-text="NAME"
            item-value="CODE"
            :text_all="$t('all')"
          />
        </Col16Layout>
        <Col16Layout>
          <BaseSelect
            :label="$t('partner_type')"
            v-model="fPARTNER_TYPE"
            :lstData="lstPartnerType"
            item-text="NAME"
            item-value="CODE"
            :text_all="$t('all')"
          />
        </Col16Layout>
        <Col16Layout>
          <BaseSelect
            :label="$t('storage_type')"
            v-model="fSTORAGE_TYPE"
            :lstData="lstStorageType"
            item-text="NAME"
            item-value="CODE"
            :text_all="$t('all')"
          />
        </Col16Layout>
        <Col16Layout>
          <BaseDatePicker
            :label="$t('out_plan_date_from')"
            v-model="fOUT_PLAN_DATE_FROM"
          />
        </Col16Layout>
        <Col16Layout>
          <BaseDatePicker
            :label="$t('out_plan_date_to')"
            v-model="fOUT_PLAN_DATE_TO"
          />
        </Col16Layout>

        <Col16Layout>
          <BaseInput v-model="fREMARK" :label="$t('remark')"  @keyPressEnter="masterSearch"/>
        </Col16Layout>
        <Col16Layout>
          <BaseInput v-model="fITEM" :label="$t('item')"  @keyPressEnter="masterSearch"/>
        </Col16Layout>
        <Col16Layout>
          <BaseSelect
            :label="$t('slip_status')"
            v-model="fSTATUS"
            :lstData="lstStatus"
            item-text="NAME"
            item-value="CODE"
            :text_all="$t('all')"
          />
        </Col16Layout>
      </v-row>
    </template>
    <template v-slot:masterBody="{ DataLayout }">
      <DataGridView
        ref="grdMaster"
        :header="[
          { dataField: 'SEQ', caption: $t('seq'), allowEditing: false },
          {
            dataField: 'SLIP_STATUS',
            caption: $t('slip_status'),
            allowEditing: false,
          },
          {
            dataField: 'DI_NO',
            caption: $t('di_no'),
            allowEditing: false,
          },
          {
            dataField: 'DI_DATE2',
            caption: $t('di_date'),
            allowEditing: false,
          },
          {
            dataField: 'DO_NO',
            caption: $t('do_no'),
            allowEditing: false,
          },
          {
            dataField: 'DO_DATE2',
            caption: $t('do_date'),
            allowEditing: false,
          },
          {
            dataField: 'RO_NO',
            caption: $t('ro_no'),
            allowEditing: false,
          },
          {
            dataField: 'RO_DATE',
            caption: $t('ro_date'),
            allowEditing: false,
          },
          {
            dataField: 'PARTNER_ID',
            caption: $t('partner_id'),
            allowEditing: false,
          },
          {
            dataField: 'PARTNER_NAME',
            caption: $t('partner_name'),
            allowEditing: false,
          },
          {
            dataField: 'OUTGOING_TYPE',
            caption: $t('outgoing_type'),
            allowEditing: false,
            lookup: {
              dataSource: lstStorageType,
              displayExpr: 'NAME',
              valueExpr: 'CODE',
            },
          },
          {  dataField: 'PALLET_COUNT',caption: $t('pallet_count'), allowEditing: false, formatFloat:'0', summaryType: 'sum'  },
           {
            dataField: 'W_COUNT',
            caption: $t('w_count'),
            allowEditing: false,
            visible: false,
            formatFloat: f_num1
          },
          {
            dataField: 'QTY',
            caption: $t('p_count'),
            allowEditing: false,
            formatFloat: f_num2,
            summaryType: 'sum'
          },
          {
            dataField: 'TOTAL_WEIGHT',
            caption: $t('qty'),
            allowEditing: false,
            formatFloat: f_num3,
            summaryType: 'sum'
          },
           {
            dataField: 'ITEM_COUNT',
            caption: $t('item_count'),
            allowEditing: false,
          },
          {
            dataField: 'BL_NO',
            caption: $t('bl_no'),
            allowEditing: false,
          },

          {
            dataField: 'CARTON_QTY',
            caption: $t('carton_qty'),
            allowEditing: false,
          },
          {
            dataField: 'ORIGIN',
            caption: $t('origin'),
            allowEditing: false,
            lookup: {
              dataSource: lstOrigin,
              displayExpr: 'NAME',
              valueExpr: 'CODE',
            },
          },
         
          {
            dataField: 'UNIT',
            caption: $t('unit'),
            allowEditing: false,
          },
         
          {
            dataField: 'PK',
            caption: $t('pk'),
            allowEditing: false,
            visible: false,
          },
        ]"
        sel_procedure="CW_SEL_CS40030_2_NOCACHE"
        :filter_paras="[
          fCompanyPK,
          fBizCenterPK,
          fSTATUS,
          fDI_NO,
          fDO_NO,
          fBL_NO,
          fDI_DATE_FROM,
          fDI_DATE_TO,
          fConsignor,
          fORIGIN,
          fOUT_PLAN_DATE_FROM,
          fOUT_PLAN_DATE_TO,
          fPARTNER_TYPE,
          fSTORAGE_TYPE,
          fREMARK,
          fITEM,
        ]"
        :max_height="DataLayout.masterBodyHeight"
        @is_process="isProcessing = $event"
        @cellDblClickData="masterCellDblClickData"
      />
    </template>

    <AlertDialog ref="alertDialog" />
    <ConfirmDialog
      ref="confirmDialog"
      :dialogInfo="[$t('do_you_want_delete')]"
      @onConfirm="onDelete()"
    />
    <ConfirmDialog
      ref="confirmDialog4"
      :dialogInfo="[$t('do_you_want_delete')]"
      @onConfirm="onDeleteMapping()"
    />
    <ConfirmDialog
      ref="confirmDialog2"
      :dialogInfo="[$t('do_you_want_confirm_this_slip')]"
      @onConfirm="onCONFIRM()"
    />
    <ConfirmDialog
      ref="confirmDialog3"
      :dialogInfo="[$t('do_you_want_cancel_this_slip')]"
      @onConfirm="onCANCEL()"
    />
   
    <form-entry ref="refFormEntry"  @callBackData="callBackData"/>
  </DefaultLayout>
  
</template>

<script>
import DefaultLayout from "@/components/control/DefaultLayout";
import Col16Layout from "@/components/control/Col16Layout";
import Col26Layout from "@/components/control/Col26Layout";
import Col36Layout from "@/components/control/Col36Layout";
import AlertDialog from "@/components/dialog/AlertDialog";
import ConfirmDialog from "@/components/dialog/ConfirmDialog";
import FormEntry from "@/pages/CS/40/CS40030_POP01";

export default {
  layout: "default",
  middleware: "user",
  components: {
    DefaultLayout,
    Col16Layout,
    Col26Layout,
    Col36Layout,
    AlertDialog,
    ConfirmDialog,
    FormEntry
  },

  data: () => ({
    dashboard: {
      TODAY: null,
      L_NUM_OF_DO: null,
      L_NUM_OF_DI: null,
      L_NUM_OF_PICKING: null,
      L_NUM_OF_COMPLETE: null,
    },

    lstCompany: [],
    lstBiz: [],
    lstStatus: [],
    lstOrigin: [],
    lstPartnerType: [],
    lstOutGoingType: [],
    lstStorageType: [],
    //lstStatus: [],    
    lstReportList: [],
    lstStatusType: [],

    fReports: "",

    fCompanyPK: "",
    fBizCenterPK: null,
    fSTATUS: null,
    fDI_NO: null,
    fDO_NO: null,
    fBL_NO: null,
    fDI_DATE_FROM: null,
    fDI_DATE_TO: null,
    fConsignor: null,
    fORIGIN: null,
    fOUT_PLAN_DATE_FROM: null,
    fOUT_PLAN_DATE_TO: null,
    fPARTNER_TYPE: null,
    fSTORAGE_TYPE: "MAN",
    fREMARK: null,
    fITEM: null,

    
    f_num1: 0,
    f_num3: 0,
    f_num2: 0,


  }),
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    cwCommonParam() {
      return {...this.$store.getters["auth/cwCommonParam"]}
    }
  },
  watch: {
    fCompanyPK(val) {
      this.loadBizCenterSearch();
    },
   
  },

  mounted() {
    this.dashboardLoad();
    this.loadCommentCode();
    this.getReportList();

    this.f_num1 = this.cwCommonParam.CW_F_NUM1;
    this.f_num2 = this.cwCommonParam.CW_F_NUM2;
    this.f_num3 = this.cwCommonParam.CW_F_NUM3;
  },
  methods: {

    callBackData(obj) {        
        if (obj == 1)
        {
          this.masterSearch();         
        }       
    },

    async dashboardLoad() {
      const dso = {
        type: "control",
        selpro: "CW_SEL_CS40030_1",

        para: [this.dashboard.TODAY],
        elname: [
          "_rowstatus",
          "L_NUM_OF_DO",
          "L_NUM_OF_DI",
          "L_NUM_OF_PICKING",
          "L_NUM_OF_COMPLETE",
        ],
        data: this.dashboard,
      };
      //"update"
      let row = await this._dsoCall(dso, "select", false);
      if (row) {
        this.dashboard.L_NUM_OF_DO = row.L_NUM_OF_DO;
        this.dashboard.L_NUM_OF_DI = row.L_NUM_OF_DI;
        this.dashboard.L_NUM_OF_PICKING = row.L_NUM_OF_PICKING;
        this.dashboard.L_NUM_OF_COMPLETE = row.L_NUM_OF_COMPLETE;
      }
    },
    async loadCommentCode() {
      this.isProcessing = true;
      let param = [this.user.PK];
      const dso = {
        type: "list",
        selpro: "SYS_SEL_LIST_COMPANY",
        para: param,
      };
      this.lstCompany = await this._dsoCall(dso, "select", false);

      this.fCompanyPK = this.user.TCO_COMPANY_PK;
      if (!this.fCompanyPK) {
        if (this.lstCompany.length > 0) {
          this.fCompanyPK = this.lstCompany[0].PK;
        }
      }

      this.doCompany = this.fCompanyPK;

      let lstCommoncode = await this._getCommonCode2(
        ["CODC0010", "LGCM0210", "CS0002", "CS0001", "CS0004", "LGIN0220"],
        this.user.TCO_COMPANY_PK
      );
      this.lstPartnerType = lstCommoncode[0];
      this.lstOrigin = lstCommoncode[1];
      this.lstIncomingType = lstCommoncode[2];
      //this.lstStatus = lstCommoncode[3];
      this.lstStatus = lstCommoncode[4];
      this.lstStorageType = lstCommoncode[5];
    },

    async getReportList() {
      const dso = {
        type: "list",
        selpro: "CW_GET_REPORT_LIST_01",
        para: ["LGCM0050", "CS40030"] //type array[]
      };
      this.lstReportList = await this._dsoCall(dso, "select", false);      
      if (this.lstReportList.length > 0) {
        this.fReports = this.lstReportList[0].CODE;
      }
    },

    async loadBizCenterSearch() {
      this.isProcessing = true;
      let param = [this.fCompanyPK];
      const dso = {
        type: "grid",
        selpro: "LG_SEL_WMS_BIZ",
        para: param,
      };
      this.lstBiz = await this._dsoCall(dso, "select", false);

      this.isProcessing = false;
    },

    masterSearch() {
      this.$refs.grdMaster.loadData();
      this.dashboardLoad();
    },
    masterAddNew() {
      // this.hideMasterLayoutDetail();
      // this.$refs.masterLayout.showDetail();
       this.$refs.refFormEntry.dialogIsShow = true;
    },

    masterCellDblClickData(data) {
      //TODO set PK
      if (this.$refs.grdMaster.getSelectRowsData().length > 0) {
        let row = this.$refs.grdMaster.getSelectRowsData()[0];
        
        this.$refs.refFormEntry.masterData.PK = row.PK;
        this.$refs.refFormEntry.dialogIsShow = true;          
      }
    },

    masterUpdate() {
     
      if (this.$refs.grdMaster.getSelectRowsData().length > 0) {
        let row = this.$refs.grdMaster.getSelectRowsData()[0];
        this.masterCellDblClickData(row);
      }
    },
    onPrint(obj) {
      if (obj == 1) {
        let selectRows3 = this.$refs.grdMaster.getSelectRowsData().length;
        if (selectRows3 == 0) {
          this.showNotification(
            "danger",
            this.$t("pls_choose_one_detail_first"),
            ""
          );
          return;
        }
        this.onReport(
          this.$refs.grdMaster.getSelectRowsData()[0].PK,
          this.$refs.grdMaster.getSelectRowsData()[0].TCO_BUSPLACE_PK
        );
        // this.onReport2(
        //   this.$refs.grdMaster.getSelectRowsData()[0].PK,
        //   this.$refs.grdMaster.getSelectRowsData()[0].TCO_COMPANY_PK
        // );
      } else if (obj == 2) {
        if (!this._hasValue(this.riMaster.PK)) {
          return;
        }
        this.onReport(this.riMaster.PK, this.riMaster.TCO_BUSPLACE_PK);
        //this.onReport2(this.riMaster.PK, this.riMaster.TCO_COMPANY_PK);
      }
      //TODO Print
    },

    async onReport(PK, TCO_BUSPLACE_PK) {
      let p_param = [PK];
      let report_no =this.fReports;
      let report_path = "";
      let report_name = "";
      let excel = [];
      let report_name_ext = "pdf";
    console.log(this.fReports);
      switch (report_no) {
        case "01": { //KẾ HOẠCH XUẤT HÀNG
        if(this.$refs.grdMaster.getSelectRowsData()[0].STORAGE_TYPE === 'AUTO')
        {
          report_path = "report/CS/40/rpt_CS40030_01_V2.xlsx";
        } else
        {
          report_path = "report/CS/40/rpt_CS40030_01.xlsx";
        }
          
          
          report_name = "rpt_CS40030_01." + report_name_ext;

          excel = [
            //sheet1
            {
              sheet: 1,
              insertRange: [
                {
                  range: "A1:AC3",
                  proc: "CW_RPT_BUSPLACE_INFO",
                  params: [TCO_BUSPLACE_PK],
                }, //header
                 {
                   range: "A4:AC30",
                   proc: "CW_RPT_CS40030_01_1",
                   params: [...p_param],
                  }, //master
              ],
               insertRows: [
                 {
                   startRow: 24,
                   proc: "CW_RPT_CS40030_01_2_NOCACHE",
                   params: [...p_param],
                   stringColumns: ["ITEM_CODE", "ITEM_NAME"],
                   subStyle: { font: { bold: true, size: 16  } },
                 },
               ],
            },
          ];

          break;
        }

        case "02": { // lệnh xuất kho
          report_path = "report/CS/40/rpt_CS40030_02.xlsx";
          report_name = "rpt_CS40030_02." + report_name_ext;

          excel = [
            //sheet1
            {
              sheet: 1,
              insertRange: [
                {
                  range: "A1:T3",
                  proc: "CW_RPT_BUSPLACE_INFO",
                  params: [TCO_BUSPLACE_PK],
                }, //header
                 {
                   range: "A4:T23",
                   proc: "CW_RPT_CS40030_01_1",
                   params: [...p_param],
                 }, //master
              ],
               insertRows: [
                 {
                   startRow: 16,
                   proc: "CW_RPT_CS40030_02_2_NOCACHE",
                   params: [...p_param],
                   stringColumns: ["ITEM_CODE", "ITEM_NAME"],
                   subStyle: { font: { bold: true, size: 14  } },
                 },
               ],
            },
          ];

          break;

        }
        case "03": { // lệnh xuất kho
          report_path = "report/CS/40/rpt_CS40030_03.xlsx";
          report_name = "rpt_CS40030_03." + report_name_ext;

          excel = [
            //sheet1
            {
              sheet: 1,
              insertRange: [
                {
                  range: "A1:T3",
                  proc: "CW_RPT_BUSPLACE_INFO",
                  params: [TCO_BUSPLACE_PK],
                }, //header
                 {
                   range: "A4:T23",
                   proc: "CW_RPT_CS40030_01_1",
                   params: [...p_param],
                 }, //master
              ],
               insertRows: [
                 {
                   startRow: 16,
                   proc: "CW_RPT_CS40030_03_2_NOCACHE",
                   params: [...p_param],
                   stringColumns: ["ITEM_CODE", "ITEM_NAME"],
                   subStyle: { font: { bold: true, size: 14  } },
                 },
               ],
            },
          ];

          break;
        }

        default:
          report_path = "";
          break;
      }

      if (!report_path) {
        this.showNotification(
          "danger",
          this.$t("please_select_report"),
          "",
          4000
        );
        return;
      }

       const res = await this.$axios.$get("/dso/makereport", {
         responseType: "blob",
         params: { template: report_path, excel: JSON.stringify(excel), convert: report_name_ext },
       });
       if (res) {
         this._ExcelSaveAs(res, report_name);
       } else {
         this.showNotification(
           "danger",
           this.$t("fail_to_export_report"),
           "",
           4000
         );
       }
     },
    // const res = await this.$axios.$get("/dso/makereport", {
    //     responseType: "blob",
    //     params: { template: report_path, excel: JSON.stringify(excel) },
    //   });

    //   let file_nm =
    //     "rpt_6045081_CONSOLIDATE" + "_" + this.user.USER_ID + ".xlsx";
    //   if (res && res.size > 0) {
    //     this._ExcelSaveAs(res, file_nm);
    //   } else {
    //     this.showNotification(
    //       "danger",
    //       this.$t("fail_to_export_report"),
    //       "",
    //       4000
    //     );
    //   }
    // },

    async onReport2(PK, TCO_BUSPLACE_PK) {
      let p_param = [PK];
      let report_no = "02";
      let report_path = "";
      let report_name = "";
      let excel = [];
      let report_name_ext = "xlsx";

      switch (report_no) {
        case "02": {
          report_path = "report/CS/40/rpt_CS40030_02.xlsx";
          report_name = "rpt_CS40030_02." + report_name_ext;

          excel = [
            //sheet1
            {
              sheet: 1,
              insertRange: [
                {
                  range: "A1:T3",
                  proc: "CW_RPT_BUSPLACE_INFO",
                  params: [TCO_BUSPLACE_PK],
                }, //header
                 {
                   range: "A4:T23",
                   proc: "CW_RPT_CS40030_01_1",
                   params: [...p_param],
                 }, //master
              ],
               insertRows: [
                 {
                   startRow: 16,
                   proc: "CW_RPT_CS40030_02_2_NOCACHE",
                   params: [...p_param],
                   stringColumns: ["ITEM_CODE", "ITEM_NAME"],
                   subStyle: { font: { bold: true, size: 14  } },
                 },
               ],
            },
          ];

          break;
        }

        default:
          report_path = "";
          break;
      }

      if (!report_path) {
        this.showNotification(
          "danger",
          this.$t("please_select_report"),
          "",
          4000
        );
        return;
      }

      const res = await this.$axios.$get("/dso/makereport", {
        responseType: "blob",
        params: { template: report_path, excel: JSON.stringify(excel), convert: report_name_ext },
      });
      if (res) {
        this._ExcelSaveAs(res, report_name);
      } else {
        this.showNotification(
          "danger",
          this.$t("fail_to_export_report"),
          "",
          4000
        );
      }
    },

    detailDelete() {
      this.$refs.confirmDialog.dialogIsShow = true;
    },
    onDelete() {
      this.onControl("delete");
    },
    detailPrint() {
      //TODO Print
    },

  },
};
</script>
