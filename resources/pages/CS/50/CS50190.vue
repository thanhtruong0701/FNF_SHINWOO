<template>
<v-container fluid class="pa-0" v-resize="onResize">
  <v-row no-gutters>
    <v-col cols="12">
      <!-- Search Panel -->
      <v-row dense align="center" justify="center" id="searchPanel">
        <v-col cols="12">
          <v-card outlined tile>
            <v-row dense align="center" class="pa-3">
              <v-col lg="6" cols="12" class="pt-2">
                <BaseSelect :label="$t('company')" :lstData="companyList" item-text="TEXT" item-value="PK" v-model="selectedCompany" />
              </v-col>
              <v-col lg="6" cols="12" class="pt-2">
                <BaseSelect item-text="TEXT" item-value="PK" :label="$t('biz_center')" :lstData="bizList" v-model="selectedBiz" />
              </v-col>
              <v-col cols="6">
                <BaseInput readonly :label="$t('consignor')" v-model="consignorName" @dblclick="$refs.partnerDialog.dialogIsShow = true">
                  <!-- <v-text-field dense hide-details readonly :label="$t('consignor')" v-model="consignorName" @dblclick="$refs.partnerDialog.dialogIsShow = true"> -->
                  <template v-slot:append>
                    <v-tooltip bottom>
                      <template v-slot:activator="{ on }">
                        <v-icon v-on="on" :color="currentTheme" @click="$refs.partnerDialog.dialogIsShow = true">mdi-window-restore</v-icon>
                      </template>
                      <span>{{ $t('consignor') }}</span>
                    </v-tooltip>
                    <v-tooltip bottom>
                      <template v-slot:activator="{ on }">
                        <v-icon v-on="on" :color="currentTheme" @click="consignorName = '', consignorID = '', consignorPK = ''">mdi-eraser</v-icon>
                      </template>
                      <span>{{ $t('reset', 'common') }}</span>
                    </v-tooltip>
                  </template>
                  <!-- </v-text-field> -->
                </BaseInput>
              </v-col>
              <!-- Settlement Period From ~ To -->
              <v-col cols="2">
                <BaseDatePicker :label="$t('from')" v-model="fromDate" default clea />
                <!-- <date-picker :label="$t('settlement_period_from')" @returnValue="fromDate = $event"></date-picker> -->
              </v-col>
              <v-col cols="2">
                <BaseDatePicker :label="$t('to')" v-model="toDate" default />
                <!-- <date-picker :label="$t('settlement_period_to')" @returnValue="toDate = $event"></date-picker> -->
              </v-col>
              <v-col lg="2" cols="12" class="pt-2">
                <div class="d-flex justify-end">
                  <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="search" />
                  <BaseButton icon_type="excel" :btn_text="$t('summary')" @onclick="onReportExcel" />
                  <BaseButton icon_type="excel" :btn_text="$t('group')" @onclick="onReportGroup" />
                  <!--BaseButton icon_type="print" :btn_text="$t('pdf')" @onclick="onPDF2" /-->
                </div>
              </v-col>

            </v-row>
          </v-card>
        </v-col>
      </v-row>
      <!-- Data Table -->
      <v-row dense align="center" justify="center">
        <v-col cols="12">
          <DataGridView ref="Grd_Service" 
                :header="[{  dataField: 'GRP_NM',   caption: this.$t('group') , allowEditing: false },
                          {  dataField: 'SERVICE_CODE',   caption: this.$t('service_code') , allowEditing: false },
                          {  dataField: 'SEVICE_NAME_E',   caption: this.$t('sevice_name') , allowEditing: false },
                          {  dataField: 'UOM',   caption: this.$t('uom') , allowEditing: false },
                          {  dataField: 'SERVICE_QTY',   caption: this.$t('service_qty') , allowEditing: false , formatFloat:'2'},
                          {  dataField: 'U_PRICE',   caption: this.$t('u_price') , allowEditing: false, formatFloat:'0' },
                          {  dataField: 'AMT',   caption: this.$t('amt') , allowEditing: false, formatFloat:'0' },
                          {  dataField: 'VAT_RATE',   caption: this.$t('vat_rate') , allowEditing: false, formatFloat:'0' },
                          {  dataField: 'VAT_AMT',   caption: this.$t('vat_amt') , allowEditing: false, formatFloat:'0' },
                          {  dataField: 'TT_AMT',   caption: this.$t('tt_amt') , allowEditing: false, formatFloat:'0' },
                         ]" 
                :gridexpandAll="true" 
                @onRowPrepared="onRowPrepared"  
                sel_procedure="CW_CS50190_SERVICE_NOCACHE" 
                :filter_paras="[this.selectedCompany,
                                this.selectedBiz,
                                this.consignorPK,
                                this.fromDate,
                                this.toDate ]" 
                :max_height="limitHeight-400" 
                @is_process="isProcessing=$event" 
          />
        </v-col>
      </v-row>
       <v-row dense align="center" justify="center">
         <v-col cols="12">
          <DataGridView ref="Grd_Stock" 
                :header="headers"   
                :gridexpandAll="true" 
                @onRowPrepared="onRowPrepared1"  
                sel_procedure="CW_CS50190_STOCK_NOCACHE" 
                :filter_paras="[this.selectedCompany,this.selectedBiz,this.consignorPK,fromDate,toDate ]" 
                :max_height="limitHeight" @is_process="isProcessing=$event" 
          />
        </v-col>
      </v-row>
    </v-col>
  </v-row>

  <partner-dialog ref="partnerDialog" @callBackData="handleReturnedPartner" />
</v-container>
</template>

<script>
import moment from "moment";
export default {
  layout: "default",
  middleware: "user",

  components: {
    PartnerDialog: () => import("@/components/dialog/CWPartnerDialog"),
  },
  /*############### data ######################*/
  data: () =>
    ({
      consignorName: '',
      consignorID: '',
      consignorPK: '',
      selectedCompany: null,
      companyList: [],
      selectedBiz: null,
      bizList: [],
      fromDate: '',
      toDate: '',
      bgColor1: "#9FC5E8",
      bgColor2: "#FCE5CD" ,
    }),
  /*############### watch ######################*/
  created() {
    
    this.getListCodes()
  },

  /*############### mounted #######################*/
  mounted() {
    this.selectedCompany = this.user.TCO_COMPANY_PK
    this.getListCodes()
  },
  /*############### watch ######################*/
  watch: {
    toDate(val) {
      if (val) {
        if (val < this.fromDate) {
          this.toDate = this.fromDate;
        }
      }
    }

  },
  /*############### computed ######################*/
  computed: {
    user() {
      return this.$store.getters["auth/user"]
    },
    /*----------------------------*/
    limitHeight() {
      return this.formContainerHeight - 100
    },
     headers() 
    {
          return [  {  dataField: 'TR_DATE',   caption: this.$t('date') , allowEditing: false },
                    {
                        caption: this.$t("begin"),
                        alignment: "center",
                        columns: [                        
                          {dataField: 'BEGIN_QTY',caption: this.$t('ctn'), allowEditing: false, formatFloat: '0' ,bgColor: this.bgColor2},
                          {dataField: 'BEGIN_WEIGHT',caption: this.$t('qty(kg)'), allowEditing: false, formatFloat:'3' },
                          {dataField: 'BEGIN_PLTS',caption: this.$t('plts'), allowEditing: false, formatFloat: 0 ,bgColor: this.bgColor1 },
                        ],
                    },
                    {
                      caption: this.$t("in"),
                      alignment: "center",
                      columns: [                      
                        {dataField: 'IN_QTY',caption: this.$t('ctn'), allowEditing: false,  formatFloat: '0'  ,bgColor: this.bgColor2},
                        {dataField: 'IN_WEIGHT',caption: this.$t('qty(kg)'), allowEditing: false,  formatFloat: '2' },
                        {dataField: 'IN_PLTS',caption: this.$t('plts'), allowEditing: false, formatFloat: 0 ,bgColor: this.bgColor1},
                      ],
                    },
           
                    {
                      caption: this.$t("out"),
                      alignment: "center",
                      columns: [                      
                        {dataField: 'OUT_QTY',caption: this.$t('ctn'), allowEditing: false,  formatFloat: '0'  ,bgColor: this.bgColor2},
                        {dataField: 'OUT_WEIGHT',caption: this.$t('qty(kg)'), allowEditing: false,  formatFloat: '2' },
                        {dataField: 'OUT_ALL_PLTS',caption: this.$t('plts'), allowEditing: false,  formatFloat: '0' },
                        {dataField: 'OUT_PLTS',caption: this.$t('plts_charge'), allowEditing: false, formatFloat: 0 ,bgColor: this.bgColor1},
                      ],
                    },
                    {
                    caption: this.$t("end"),
                    alignment: "center",
                    columns: [                      
                      {dataField: 'END_QTY',caption: this.$t('ctn'), allowEditing: false,  formatFloat: '0' ,bgColor: this.bgColor2 },
                      {dataField: 'END_WEIGHT',caption: this.$t('qty(kg)'), allowEditing: false,  formatFloat: '2' },
                      {dataField: 'END_PTLS',caption: this.$t('plts'), allowEditing: false, formatFloat: 0 ,bgColor: this.bgColor1},
                    ],
                  },                  
               ];
      },
  },
  /*############### methods #######################*/
  methods: {
    handleReturnedPartner(data) {
      this.consignorName = `${data.PARTNER_ID} - ${data.PARTNER_NAME}`
      this.consignorID = `${data.PARTNER_ID}`
      this.consignorPK = `${data.PK}`
    },
    //------------------------------------------------------------------
    async getListCodes() {
      const dsoCompany = {
        type: "list",
        selpro: "sys_sel_list_company",
        para: [this.user.PK]
      }
      const resultCompany = await this._dsoCall(dsoCompany, "select", false);
      this.companyList = resultCompany ? resultCompany : []
      const dsoBiz = {
        type: "list",
        selpro: "LG_SEL_WMS_BIZ",
        para: [this.selectedCompany]
      }
      const resultBiz = await this._dsoCall(dsoBiz, "select", false);
      this.bizList = resultBiz ? resultBiz : []
    },
    /**********************************************************************/
   
    /*-------------------------------------------------------------------------- */
    onRowPrepared(e)
     {      
          
      if(e.rowType === "data") {
        if(e.data.BOLD_YN === 'Y' && e.data.TYPE_DATA === "GROUP") 
        {
            e.rowElement.style.fontWeight = "bold"
            e.rowElement.style.background = "#FFFF00";// "#C0F40D";
            e.rowElement.style.color = "RED";
        }
        if(e.data.BOLD_YN === 'Y' && e.data.TYPE_DATA === "GRAND") 
        {
            e.rowElement.style.fontWeight = "bold"
            e.rowElement.style.background = "#C0F40D";// "#C0F40D";
            e.rowElement.style.color = "RED";
        }
       
      }
    },
    /*-------------------------------------------------------------------------- */
    onRowPrepared1(e)
     {      
          
      if(e.rowType === "data") {
       
        if(e.data.ISTOTAL === 1) 
        {
            e.rowElement.style.fontWeight = "bold"
            e.rowElement.style.background = "#C0F40D";// "#C0F40D";
            e.rowElement.style.color = "RED";
        }
       
      }
    },
    //----------------------------------------------------------------------------
    search() 
    {
       this.$refs.Grd_Service.loadData();
       this.$refs.Grd_Stock.loadData();
    },

    /* REPORT EXCEL*/
    async onReport(PK, TCO_COMPANY_PK) {
      var param = [{
        P_RPT_ID: "rptCS50060",
        P_RPT_URL: "report/CS/50",
        P_RPT_FILE: "rpt_CS50060",
        P_COMPANY: this.selectedCompany,
        P_TCO_BUSPLACE_PK: this.selectedBiz,
        P_CONSIGNOR_PK: this.consignorPK,
        P_DATE_FROM: this.fromDate,
        P_DATE_TO: this.toDate,
        P_FILE_TYPE: ".xlsx"
      }];

      var file_nm = "rptCS50060_" + this.user.USER_ID + ".xlsx";
      var url_path = "/report/" + "rptCS50060" + "/" + "rpt_CS50060";
      try {
        const result = await this.$axios.$get(url_path, {
          responseType: "blob",
          params: {
            para: param
          }
        });
        this._ExcelSaveAs(result, file_nm);
      } catch (e) {
        this.showNotification("danger", e.message, "", 4000);
      }
    },
    /* End report */
    /* REPORT PDF*/
    async onReportPDF(PK, TCO_COMPANY_PK) {
      var param = [{
        P_RPT_ID: "rptCS50060",
        P_RPT_URL: "report/CS/50",
        P_RPT_FILE: "rpt_CS50060",
        P_COMPANY: this.selectedCompany,
        P_TCO_BUSPLACE_PK: this.selectedBiz,
        P_CONSIGNOR_PK: this.consignorPK,
        P_DATE_FROM: this.fromDate,
        P_DATE_TO: this.toDate,
        P_FILE_TYPE: ".pdf"
      }];

      var file_nm = "rptCS50060_" + this.user.USER_ID + ".pdf";
      var url_path = "/report/" + "rptCS50060" + "/" + "rpt_CS50060";
      try {
        const result = await this.$axios.$get(url_path, {
          responseType: "blob",
          params: {
            para: param
          }
        });
        this._ExcelSaveAs(result, file_nm);
      } catch (e) {
        this.showNotification("danger", e.message, "", 4000);
      }
    },
    /* End PDF */

    async onExcel2() 
    {
        let report_path = "report/CS/50/rpt_CS50060_t.xlsx";
        let report_name = "rpt_CS50060_t.xlsx";
        let headerRows = [];
        let headerMaster = {};
        let excel = [];

        let headerRow1 = [
            "No"
            , "Service Charges", "", ""
        ];

        //loop month
        let dateStart = moment(this.fromDate);
        let dateEnd = moment(this.toDate);
        while (dateEnd > dateStart || dateStart.format('M') === dateEnd.format('M')) {
            headerRow1.push(dateStart.format(this.curLang.MONTH_FORMAT));
            dateStart.add(1,'month');
        }
        headerRows.push(headerRow1);

        excel = [
            {
                sheet: 1,
                insertRange: [
                    { range: "A1:E6", proc: "CW_RPT_CS50060_2_NOCACHE", params: [ this.selectedCompany, this.selectedBiz, this.consignorPK, this.fromDate, this.toDate   ]}
                ],
                insertHeader: [
                    {
                        startRow: 8, column: "E", merge: "row",
                        data: headerRows
                    }
                ],
                insertRows: [
                    {   
                        startRow: 9, by: "index", column: "E"
                        , proc: "CW_RPT_CS50060_1_T_NOCACHE", params: [ this.selectedCompany, this.selectedBiz, this.consignorPK, this.fromDate, this.toDate   ]
                        
                    }
                ],
            }
        ]
        const res = await this.$axios.$get('/dso/makereport', { responseType: "blob", params:{ template:  report_path ,excel: JSON.stringify(excel), debug: true  } }  );

        if(res && res.size > 0){
            this._ExcelSaveAs(res, report_name); 
        } else {
            this.showNotification( "danger", this.$t("fail_to_export_report"), "", 4000 );
        }

    },
    /*PDF*/
    async onPDF2() 
    {
        let report_path = "report/CS/50/rpt_CS50060_t.xlsx";
        let report_name = "rpt_CS50060_t.pdf";
       // let report_name_ext  = "rpt_CS50060_t.pdf";
        let report_name_ext = "pdf";
        let headerRows = [];
        let headerMaster = {};
        let excel = [];

        let headerRow1 = [
            "No"
            , "Service Charges", "", ""
        ];

        //loop month
        let dateStart = moment(this.fromDate);
        let dateEnd = moment(this.toDate);
        while (dateEnd > dateStart || dateStart.format('M') === dateEnd.format('M')) {
            headerRow1.push(dateStart.format(this.curLang.MONTH_FORMAT));
            dateStart.add(1,'month');
        }
        headerRows.push(headerRow1);

        excel = [
            {
                sheet: 1,
                insertRange: [
                    { range: "A1:E6", proc: "CW_RPT_CS50060_2_NOCACHE", params: [ this.selectedCompany, this.selectedBiz, this.consignorPK, this.fromDate, this.toDate   ]}
                ],
                insertHeader: [
                    {
                        startRow: 8, column: "E", merge: "row",
                        data: headerRows
                    }
                ],
                insertRows: [
                    {   
                        startRow: 9, by: "index", column: "E"
                        , proc: "CW_RPT_CS50060_1_T_NOCACHE", params: [ this.selectedCompany, this.selectedBiz, this.consignorPK, this.fromDate, this.toDate   ]
                        
                    }
                ],
            }
        ]
        const res = await this.$axios.$get('/dso/makereport', { responseType: "blob", params:{ template:  report_path ,excel: JSON.stringify(excel), convert: report_name_ext  } }  );
        //params: { template: report_path, excel: JSON.stringify(excel), convert: report_name_ext },
        if(res && res.size > 0){
            this._ExcelSaveAs(res, report_name); 
        } else {
            this.showNotification( "danger", this.$t("fail_to_export_report"), "", 4000 );
        }

    },
    /*END PDF*/
    /*******************************************/
     async onReportExcel() 
     {

            var param = [{
                P_RPT_ID: "rptCS50190",
                P_RPT_URL: "report/CS/50",
                P_RPT_FILE: "rpt_CS50190_Billing",
                P_COMPANY: this.selectedCompany,
                P_BUSPLACE_PK: this.selectedBiz,
                P_PARTNER_PK:this.consignorPK,
                P_FROM_DATE:this.fromDate,
                P_TO_DATE: this.toDate,
                P_FILE_TYPE: ".xlsx",
                P_SECOND_DB_YN: this.SECOND_DB_YN,

            }, ];
            

            var file_nm = param.P_RPT_FILE + this.user.USER_ID + ".xlsx";
            var url_path = "/report/rptCS50190/rpt_CS50190_Billing" ;
            console.log(url_path);
            try {
                const result = await this.$axios.$get(url_path, {
                    responseType: "blob",
                    params: {
                        para: param
                    },
                });
                this._ExcelSaveAs(result, file_nm);
            } catch (e) {
                this.showNotification("danger", e.message, "", 4000);
            }
      },
    /*******************************************/
     async onReportGroup() 
     {

            var param = [{
                P_RPT_ID: "rptCS50190_2",
                P_RPT_URL: "report/CS/50",
                P_RPT_FILE: "rpt_CS50190_Group",
                P_COMPANY: this.selectedCompany,
                P_BUSPLACE_PK: this.selectedBiz,
                P_PARTNER_PK:this.consignorPK,
                P_FROM_DATE:this.fromDate,
                P_TO_DATE: this.toDate,
                P_FILE_TYPE: ".xlsx",
                P_SECOND_DB_YN: this.SECOND_DB_YN,

            }, ];
            

            var file_nm = param.P_RPT_FILE + this.user.USER_ID + ".xlsx";
            var url_path = "/report/rptCS50190_2/rpt_CS50190_Group" ;
            console.log(url_path);
            try {
                const result = await this.$axios.$get(url_path, {
                    responseType: "blob",
                    params: {
                        para: param
                    },
                });
                this._ExcelSaveAs(result, file_nm);
            } catch (e) {
                this.showNotification("danger", e.message, "", 4000);
            }
      }, 
    /*******************************************/
    
  }
}
</script>
