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
                                   <BaseSelect :label="$t('company')" :lstData="companyList" item-text="TEXT" item-value="PK" v-model="selectedCompany"  />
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
                                <v-col  cols="2" >
                                    <BaseDatePicker :label="$t('checking_date')" v-model="fromDate"  default clea />
                                    
                                    <!-- <date-picker :label="$t('settlement_period_from')" @returnValue="fromDate = $event"></date-picker> --> 
                                </v-col>
                            
                                 <v-col lg="4" cols="12" class="pt-2">
                                   <div class="d-flex justify-end">
                                       <BaseButton icon_type="search" :btn_text="$t('search')"  @onclick="search" />
                                       <BaseButton icon_type="print"   :btn_text="$t('EXCEL')"  @onclick="onEXCELReport"  />
                                       <BaseButton icon_type="print"   :btn_text="$t('PDF')"    @onclick="onReportpdf"  />
                                    </div>
                                </v-col>
                              
                            </v-row> 
                    </v-card>
                </v-col>
            </v-row>
            <!-- Data Table -->
            <v-row dense align="center" justify="center">
                <v-col cols="12">
                    <DataGridView ref="dataGrid" 
                                  :header="[  {  dataField: 'TYPE_NAME',    caption: this.$t('type_name') , allowEditing: false, allowMerge: true },
                                              { dataField: 'ITEM_NAME',     caption: this.$t('item_name') , allowEditing: false },
                                              { dataField: 'DAILY_SUM',     caption: this.$t('daily_sum') , allowEditing: false,  formatFloat:'0', },
                                              { dataField: 'MONTH_SUM',     caption: this.$t('month_sum') , allowEditing: false , formatFloat:'0',}, 
                                              { dataField: 'YEARLY_SUM',    caption: this.$t('yearly_sum') , allowEditing: false, formatFloat:'0', },
                                          ]"
                                  sel_procedure="CW_CS50070_2_NOCACHE" 
                                  :filter_paras="[this.selectedCompany,this.selectedBiz,this.consignorPK,fromDate ]" 
                                  :max_height="limitHeight" 
                                  @onRowPrepared="onRowPrepared"
                                  @is_process="isProcessing=$event" />
                </v-col>
            </v-row>
        </v-col>
    </v-row>

    <partner-dialog ref="partnerDialog" @callBackData="handleReturnedPartner" />
</v-container>
</template>

<script>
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
        selectedBiz: null,
        bizList: [],
        fromDate: '',
        toDate: '',
        headers:[],
    }),
    /*############### watch ######################*/
    created() {
       this.headers=[{
                      dataField: 'SEQ',
                      caption: this.$t('seq'),
                      width:80
                  },
                  {
                      dataField: 'SERVICE_CHARGE',
                      caption: this.$t('service_charge'),
                      width:200
                  }

            ];
        this.getListCodes() 
    },

    /*############### mounted #######################*/
    mounted() 
    {      
        this.selectedCompany   = this.user.TCO_COMPANY_PK
        this.getListCodes()   
    },  
    /*############### watch ######################*/
    watch: 
    {
      toDate(val)
      {
          if(val)
          {
              if(val < this.fromDate)
              {
                this.toDate = this.fromDate;
              }
          }
      }

    },
    /*############### computed ######################*/
    computed: 
    {
        user() 
        {
            return this.$store.getters["auth/user"]
        },
        /*----------------------------*/ 
        limitHeight() 
        {
            return this.formContainerHeight - 100
        },
       
    },
   /*############### methods #######################*/
    methods: 
    {
            handleReturnedPartner(data)
            {
                this.consignorName = `${data.PARTNER_ID} - ${data.PARTNER_NAME}`
                this.consignorID = `${data.PARTNER_ID}`
                this.consignorPK = `${data.PK}`
            },
            //------------------------------------------------------------------
            async getListCodes() 
            {
                const dsoCompany = { type: "list", selpro: "sys_sel_list_company", para: [ this.user.PK ] }
                const resultCompany = await this._dsoCall(dsoCompany, "select", false);
                this.companyList = resultCompany ? resultCompany : []
                const dsoBiz = { type: "list", selpro: "LG_SEL_WMS_BIZ", para: [ this.selectedCompany ] }
                const resultBiz = await this._dsoCall(dsoBiz, "select", false);
                this.bizList = resultBiz ? resultBiz : []
            },
            //----------------------------------------------------------------------------
            search() 
            { 
                this.$refs.dataGrid.loadData();
               
            },
            onRowPrepared(e) 
            {
                if (e.rowType == "data") { 
                    if (e.data.ITEM_NAME == "Sum Detail Fee"  ) {
                        e.rowElement.style.fontWeight = "bold";
                         var prn_color = 'RED';
                        e.rowElement.style.color = prn_color;
                    }
                  
                }
            },
             /* REPORT EXCEL*/
        async onEXCELReport() 
        {
             var param =  [{ P_RPT_ID: "rptCS50071", P_RPT_URL: "report/CS/50", P_RPT_FILE: "rpt_CS50071",
                             P_COMPANY_PK: this.selectedCompany, 
                             P_TCO_BUSPLACE_PK:this.selectedBiz,
                             P_CONSIGNOR_PK : this.consignorPK,
                             P_DATE : this.fromDate,
                             P_FILE_TYPE:".xlsx"
                          }];

                    var file_nm = "rpt_CS50071"+this.user.USER_ID+".xlsx";
                    var url_path = "/report/"+  "rptCS50071" + "/" + "rpt_CS50071"; 
                    try 
                    {  
                        const result = await this.$axios.$get(url_path, { responseType : "blob", params: {para: param}});  
                        this._ExcelSaveAs(result, file_nm); 
                    }  
                    catch (e) 
                    { 
                        this.showNotification("danger", e.message, "", 4000);
                    }           
        },
        /* End report */
        /* REPORT PDF*/
        async onReportpdf() 
        {
             var param =  [{ P_RPT_ID: "rptCS50071", P_RPT_URL: "report/CS/50", P_RPT_FILE: "rpt_CS50071",
                             P_COMPANY_PK: this.selectedCompany,
                             P_TCO_BUSPLACE_PK:this.selectedBiz ,
                             P_CONSIGNOR_PK : this.consignorPK,
                             P_DATE : this.fromDate,
                             P_FILE_TYPE:".pdf"
                          }];

                    var file_nm = "rpt_CS50071"+this.user.USER_ID+".pdf";
                    var url_path = "/report/"+  "rptCS50071" + "/" + "rpt_CS50071"; 
                    try 
                    {  
                        const result = await this.$axios.$get(url_path, { responseType : "blob", params: {para: param}});  
                        this._ExcelSaveAs(result, file_nm); 
                    }  
                    catch (e) 
                    { 
                        this.showNotification("danger", e.message, "", 4000);
                    }           
            
        },
        /* End report */
    }
}
</script>
