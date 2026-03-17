<template>
<v-container fluid class="pa-0" v-resize="onResize">
  <v-row no-gutters>
    <v-col cols="12">
      <!-- Search Panel -->
      <v-row dense align="center" justify="center" id="searchPanel">
        <v-col cols="12">
          <v-card outlined tile>
            <v-row dense align="center" class="pa-3">
              <v-col lg="5" cols="12" class="pt-2">
                <BaseSelect :label="$t('company')" :lstData="companyList" item-text="TEXT" item-value="PK" v-model="selectedCompany" />
              </v-col>
              <v-col lg="5" cols="12" class="pt-2">
                <BaseSelect item-text="TEXT" item-value="PK" :label="$t('biz_center')" :lstData="bizList" v-model="selectedBiz" />
              </v-col>
               <v-col lg="2" cols="12" class="pt-2">
                <div class="d-flex justify-end">
                  <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="search" />
                
                </div>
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
              <v-col cols="3">
                  <div class="d-flex justify-end">
                    <BaseDatePicker :label="$t('from')" v-model="fromDate" default clea />
                    <BaseDatePicker :label="$t('to')" v-model="toDate" default />
                </div>
              </v-col>
              <v-col lg="3" cols="12" class="pt-2">
                <BaseSelect :label="$t('service_category')" 
                            :lstData="lstDataCategory" 
                            item-text="NAME"  
                            item-value="CODE" 
                            :text_all="$t('all')"   
                            v-model="lstCategory" />
              </v-col>

            </v-row>
          </v-card>
        </v-col>
      </v-row>
     <div>
              <!-- Tabs -->
              <v-tabs fixed-tabs background-color="#EEEEEE" class="mb-2" height="30" next-icon="mdi-arrow-right-bold-box-outline" prev-icon="mdi-arrow-left-bold-box-outline" :color="currentTheme" :show-arrows="$vuetify.breakpoint.xsOnly" v-model="pop_tab_idx">
                <v-tab>{{ $t('date_daily') }}</v-tab>
                <v-tab>{{ $t('by_consignor') }}</v-tab> 
                <v-tab>{{ $t('sum_from_to_date') }}</v-tab>
             
              </v-tabs>
              <!-- Tab Contents -->
              <v-tabs-items  v-model="pop_tab_idx" v-resize="onResize">
                <v-tab-item eager transition="fade-transition" reverse-transition="fade-transition">
                  <DataGridView ref="dataGrid" 
                        :header="headers" 
                        :gridexpandAll="true" 
                        sel_procedure="CW_CS50100_1_NOCACHE" 
                        :filter_paras="[this.selectedCompany,
                                        this.selectedBiz,
                                        this.consignorPK,
                                        fromDate,
                                        toDate ,
                                        this.lstCategory]" 
                        :max_height="limitHeight" 
                        @onRowPrepared="onRowPrepared"
                        @is_process="isProcessing=$event" />
                </v-tab-item>
                <v-tab-item eager transition="fade-transition" reverse-transition="fade-transition">
                   <DataGridView ref="dataGrid_consignor" 
                        :header="headers" 
                        :gridexpandAll="true" 
                        sel_procedure="CW_CS50100_3_NOCACHE" 
                        :filter_paras="[this.selectedCompany,
                                        this.selectedBiz,
                                        this.consignorPK,
                                        fromDate,
                                        toDate ,
                                        this.lstCategory]" 
                        :max_height="limitHeight" 
                        @onRowPrepared="onRowPrepared"
                        @is_process="isProcessing=$event" />
                </v-tab-item>
                <v-tab-item eager transition="fade-transition" reverse-transition="fade-transition">
                 <DataGridView ref="dataGrid_sum" 
                        :header="headers_3" 
                        :gridexpandAll="true" 
                        sel_procedure="CW_CS50100_4_NOCACHE" 
                        :filter_paras="[this.selectedCompany,
                                        this.selectedBiz,
                                        this.consignorPK,
                                        fromDate,
                                        toDate ,
                                        this.lstCategory]" 
                        :max_height="limitHeight" 
                        @onRowPrepared="onRowPrepared"
                        @is_process="isProcessing=$event" />
                </v-tab-item>
               
              </v-tabs-items>
            </div>
            <div style="display:none">
               <v-row dense align="center" justify="center">
                <v-col cols="12">
                  <DataGridView ref="dataGrid_H" 
                                :header="[  {  dataField: 'SERVICE_CATEGORY',            caption: this.$t('SERVICE_CATEGORY') , allowEditing: false },
                                      {  dataField: 'CATEGORY_NM',        caption: this.$t('CATEGORY_NM') , allowEditing: false},
                                      {  dataField: 'SERVICE_CODE',        caption: this.$t('SERVICE_CODE') , allowEditing: false},
                                      
                                      {  dataField: 'SERVICE_NAME',     caption: this.$t('SERVICE_NAME') , allowEditing: false }
                                  ]"
                                :gridexpandAll="true" 
                                sel_procedure="CW_CS50100_2_NOCACHE" 
                                :filter_paras="[this.selectedCompany,
                                                this.selectedBiz,
                                                this.consignorPK,
                                                fromDate,
                                                toDate ,
                                                this.lstCategory]" 
                              :per_height="0.1" @is_process="isProcessing=$event" />
                </v-col>
              </v-row>
            </div>  
          
      <!-- Data Table -->
      <v-row dense align="center" justify="center">
        <v-col cols="12">
         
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
    PartnerDialog: () => import("@/components/dialog/PartnerDialog"),
  },
  /*############### data ######################*/
  data: () =>
    ({
      consignorName: '',
      consignorID: '',
      consignorPK: '',
      selectedCompany: null,
      companyList: [],
      lstDataCategory:[],
      lstCategory: '',
      selectedBiz: null,
      bizList: [],
      fromDate: '',
      toDate: '',
      headers: [],
      headers_3: [],
      tab: null,
      pop_tab_idx         : 0,
      f_lag0              : true,
      f_lag1              : true,
      f_lag2              : true,
    }),
  /*############### watch ######################*/
  created() {
    this.headers = [{
        dataField: 'SEQ',
        caption: this.$t('seq'),
        width: 80
      },
      {
        dataField: 'SERVICE_CHARGE',
        caption: this.$t('service_charge'),
        width: 200
      }

    ];
    this.getListCodes()
    this.getListCodes1()
  },

  /*############### mounted #######################*/
  mounted() {
    this.selectedCompany = this.user.TCO_COMPANY_PK
    this.getListCodes()
    this.getListCodes1()
  },
  /*############### watch ######################*/
  watch: {
      toDate(val) 
      {
        if (val) {
          if (val < this.fromDate) {
            this.toDate = this.fromDate;
          }
        }
      },
       //------------------------------
      pop_tab_idx(val)
      {
          setTimeout(() => 
          {
            switch(val)
            {
                case 0:
                     this.search();
                     
                break;
                case 1:
                    this.$refs.dataGrid_consignor.loadData(); 
                    this.$refs.dataGrid_H.loadData();
                    setTimeout(() => {

                        if (this.$refs.dataGrid_consignor.getDataSource().length > 0) {
                          var data = this.$refs.dataGrid_consignor.getDataSource()[0];
                          this.headers = [
                            {
                              dataField: 'TR_DATE',
                              caption: this.$t('TR_DATE'),
                              
                            },
                            {
                              dataField: 'PARTNER_ID',
                              caption: this.$t('PARTNER_ID'),
                            
                            },
                            {
                              dataField: 'PARTNER_NAME',
                              caption: this.$t('PARTNER_NAME'),
                            
                              fixed:true,
                            },
                            {
                              dataField: 'TT_AMT',
                              caption: this.$t('TT_AMT'),
                            
                              alignment: "right",
                              formatFloat: "0",
                            },
                            
                          ];

                          var data_h = this.$refs.dataGrid_H.getDataSource();
                          var _caption=data_h[0].CATEGORY_NM;
                          var _columns=[]
                          var obj = {};
                          for (let i= 0; i<data_h.length ;i++)
                          {
                              var _dataField = data_h[i].CATEGORY_NM;
                              if(_caption == _dataField){
                                _columns.push({dataField: data_h[i].SERVICE_CODE,caption: data_h[i].SERVICE_CODE, allowEditing: false, formatFloat: "0"})
                              }else{
                                obj = {
                                      caption: this.$t(_caption),
                                      alignment: "right",
                                      columns: _columns,
                                    };
                                this.headers.push(obj);    
                                _caption=_dataField;
                                _columns=[]
                                _columns.push({dataField: data_h[i].SERVICE_CODE,caption: data_h[i].SERVICE_CODE, allowEditing: false, formatFloat: "0"})
                              }

                              if(i == data_h.length-1){
                                    var obj = {
                                      caption: _caption,
                                      alignment: "right",
                                      columns: _columns,
                                    };
                                this.headers.push(obj); 
                              }
                          }
                                    
                          this.$refs.dataGrid_consignor.reRender();
                        }
                      }, 1000);
                break;
                case 2:
                    this.$refs.dataGrid_sum.loadData(); 
                    this.$refs.dataGrid_H.loadData();
                    var d_sum = this.$refs.dataGrid_sum.getDataSource();
                    if (this.$refs.dataGrid_sum.getDataSource().length > 0) 
                    {
                        var data = this.$refs.dataGrid_sum.getDataSource()[0];
                        this.headers_3 = [
                              {
                                dataField: 'FROM_DATE',
                                caption: this.$t('FROM_DATE'),
                              
                              },
                               {
                                dataField: 'TO_DATE',
                                caption: this.$t('TO_DATE'),
                              
                              },
                              {
                                dataField: 'PARTNER_ID',
                                caption: this.$t('PARTNER_ID'),
                               
                              },
                              {
                                dataField: 'PARTNER_NAME',
                                caption: this.$t('PARTNER_NAME'),
                              
                                fixed:true,
                              },
                              {
                                dataField: 'TT_AMT',
                                caption: this.$t('TT_AMT'),
                                width:80,
                                alignment: "right",
                                formatFloat: "0",
                              },
                              
                            ];

                            var data_h = this.$refs.dataGrid_H.getDataSource();
                            var _caption=data_h[0].CATEGORY_NM;
                            var _columns=[]
                            var obj = {};
                            for (let i= 0; i<data_h.length ;i++)
                            {
                                var _dataField = data_h[i].CATEGORY_NM;
                                if(_caption == _dataField){
                                  _columns.push({dataField: data_h[i].SERVICE_CODE,caption: data_h[i].SERVICE_CODE, allowEditing: false, formatFloat: "0"})
                                }else{
                                  obj = {
                                        caption: this.$t(_caption),
                                        alignment: "right",
                                        columns: _columns,
                                      };
                                  this.headers_3.push(obj);    
                                  _caption=_dataField;
                                  _columns=[]
                                  _columns.push({dataField: data_h[i].SERVICE_CODE,caption: data_h[i].SERVICE_CODE, allowEditing: false, formatFloat: "0"})
                                }

                                if(i == data_h.length-1){
                                      var obj = {
                                        caption: _caption,
                                        alignment: "right",
                                        columns: _columns,
                                      };
                                  this.headers_3.push(obj); 
                                }
                            }
                                      
                            this.$refs.dataGrid_sum.reRender();
                          }
                        
                     
                break;
                
                
               }   
            }, 500); 
       } ,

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
    async getListCodes1() {
      let lstCommoncode = await this._getCommonCode2( ['CS0025'],  this.user.TCO_COMPANY_PK  );
      this.lstDataCategory= lstCommoncode[0];
             
    },
    onRowPrepared(e) {      
      if(e.rowType === "data") {
        if(e.data.PARTNER_ID === "GRAND TOTAL" || e.data.PARTNER_ID === "SUBTOTAL") {
          e.rowElement.style.fontWeight = "bold"
          e.rowElement.style.background = "#FFECD9";
          e.rowElement.style.color = "RED";
        }
      }
    },
    //----------------------------------------------------------------------------
    search() {
      this.$refs.dataGrid.loadData();
      this.$refs.dataGrid_H.loadData();
      
      setTimeout(() => {

        if (this.$refs.dataGrid.getDataSource().length > 0) {
          var data = this.$refs.dataGrid.getDataSource()[0];
          this.headers = [{
              dataField: 'SEQ',
              caption: this.$t('seq'),
              
            },
             {
              dataField: 'TR_DATE',
              caption: this.$t('TR_DATE'),
              
            },
            {
              dataField: 'PARTNER_ID',
              caption: this.$t('PARTNER_ID'),
             
            },
            {
              dataField: 'PARTNER_NAME',
              caption: this.$t('PARTNER_NAME'),
            
              fixed:true,
            },
            {
              dataField: 'TT_AMT',
              caption: this.$t('TT_AMT'),
             
              alignment: "right",
              formatFloat: "0",
            },
            
          ];

          var data_h = this.$refs.dataGrid_H.getDataSource();
          var _caption=data_h[0].CATEGORY_NM;
          var _columns=[]
          var obj = {};
          for (let i= 0; i<data_h.length ;i++)
          {
              var _dataField = data_h[i].CATEGORY_NM;
              if(_caption == _dataField){
                _columns.push({dataField: data_h[i].SERVICE_CODE,caption: data_h[i].SERVICE_CODE, allowEditing: false, formatFloat: "0"})
              }else{
                obj = {
                      caption: this.$t(_caption),
                      alignment: "right",
                      columns: _columns,
                    };
                this.headers.push(obj);    
                _caption=_dataField;
                _columns=[]
                _columns.push({dataField: data_h[i].SERVICE_CODE,caption: data_h[i].SERVICE_CODE, allowEditing: false, formatFloat: "0"})
              }

              if(i == data_h.length-1){
                    var obj = {
                      caption: _caption,
                      alignment: "right",
                      columns: _columns,
                    };
                this.headers.push(obj); 
              }
          }
                    
          this.$refs.dataGrid.reRender();
        }
      }, 1000);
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


  }
}
</script>
