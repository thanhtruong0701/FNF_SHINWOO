<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">
        <v-row no-gutters class=" pl-2 pt-2"> 
          <v-col cols="12">
            <v-card>
              <v-container fluid class="pt-0">
                  <v-row dense>
                    <v-col cols="3" class="pl-3">
                      <BaseSelect :label="$t('company')" v-model="selectedCompany" :lstData="companyList" item-text="TEXT" item-value="PK"/>
                    </v-col>
                    <v-col cols="2" class="pl-3">
                      <BaseSelect :label="$t('biz_place')" v-model="lstBizPlace" :lstData="bizPlaceList" item-text="TEXT" item-value="PK" />
                    </v-col>
                    <v-col cols="3" class="pl-3 pt-2">
                      <v-text-field dense hide-details readonly :placeholder="$t('doubleclick_to_get_data')" @dblclick="openPlUnitDialog"  :label="$t('pl_code')" v-model="txtPLNM"  @keypress.enter="onSearch">
                        <template v-slot:append>
                          <v-tooltip bottom>
                            <template v-slot:activator="{ on }">
                              <v-icon v-on="on" :color="currentTheme" @click="openPlUnitDialog">mdi-window-restore</v-icon>
                            </template>
                            <span>{{ $t('show_common_pl') }}</span>
                          </v-tooltip>
                          <v-tooltip bottom>
                            <template v-slot:activator="{ on }">
                              <v-icon v-on="on" :color="currentTheme" @click="onClearPL">mdi-eraser</v-icon>
                            </template>
                            <span>{{ $t('reset') }}</span>
                          </v-tooltip>
                        </template>
                      </v-text-field>
                    </v-col>
                    <v-col cols="1" class="pl-3 pt-2">
                      <BaseDatePicker v-model="frm_month" :label="$t('frm_month')" month start></BaseDatePicker>
                    </v-col>
                    <v-col cols="1" class="pl-3 pt-2">
                      <BaseDatePicker v-model="to_month" :label="$t('to_month')" month default></BaseDatePicker>
                    </v-col>
                    <v-col cols="2">
                        <div class="d-flex justify-end">
                          <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="onClickButton('btnOnSearch')" :disabled="isProcessing" />  
                          <BaseButton icon_type="print" :btn_text="$t('print')" @onclick="onClickButton('btnPrint')" :disabled="isProcessing" />
                        </div>
                    </v-col>
                  </v-row>
                  <v-row dense>
                    <v-col cols="3" class="pl-3 pt-2">
                      <BaseSelect :label="$t('type_grp')" v-model="lstTypeGroup" :lstData="typeGroupList" item-text="NAME" item-value="CODE" :text_all="$t('select_all')"/>
                    </v-col>
                    <v-col cols="2" class="pl-3 pt-2">
                      <BaseSelect :label="$t('code_grp')" v-model="lstCodeGroup" :lstData="codeGroupList" item-text="NAME" item-value="PK" :text_all="$t('select_all')" />
                    </v-col>
                    <v-col cols="3" class="pl-3 pt-2">
                      <v-text-field ref="txtAccountName" dense hide-details readonly :placeholder="$t('doubleclick_to_get_data')" :label="$t('account_name')" @dblclick="openAccountDialog" v-model="txtAccountName">
                        <template v-slot:append>
                            <v-tooltip bottom>
                                <template v-slot:activator="{ on }">
                                    <v-icon v-on="on" :color="currentTheme" @click="openAccountDialog">mdi-window-restore</v-icon>
                                </template>
                                <span>{{ $t('show_account') }}</span>
                            </v-tooltip>
                            <v-tooltip bottom>
                                <template v-slot:activator="{ on }">
                                    <v-icon v-on="on" :color="currentTheme" @click="onClearACC">mdi-eraser</v-icon>
                                </template>
                                <span>{{ $t('reset') }}</span>
                            </v-tooltip>
                        </template>
                      </v-text-field>
                    </v-col>
                    <v-col cols="2" class="pl-3 pt-2">
                      <BaseSelect :label="$t('process_type')" v-model="lstProcessType" :lstData="processTypeList" item-text="NAME" item-value="CODE" />
                    </v-col>
                  </v-row>
              </v-container>
            </v-card>
          </v-col>
      </v-row> 
      <v-row dense>
          <v-col md="4" cols="4" class="align-self-center">
            <v-btn-toggle
              dense
              mandatory
              :color="currentTheme"
              v-model="selectedTab"
            >
              <v-btn value="tabSummary">{{ $t("summary") }}</v-btn>
              <v-btn value="tabDetail">{{ $t("detail") }}</v-btn>
            </v-btn-toggle>
          </v-col>
        </v-row>
      <v-row dense>
        <v-col cols="12"> 
          <v-row>
              <v-col cols="12" v-show="selectedTab == 'tabSummary'"> 
                  <DataGridView
                    v-show="dateType=='data'"
                    ref="gridSum"
                    :header="header_Name"
                    select_mode="Single"
                    :auto_load="true"
                    :max_height="this.windowHeight - 350"
                    sel_procedure="AC_SEL_6090110_SUMMARY"
                    upd_procedure=""
                    :filter_paras="[
                        this.selectedCompany,
                        this.lstBizPlace,
                        this.frm_month,
                        this.to_month,
                        this.txtPLPK,
                        this.txtAccountCode,
                        this.lstTypeGroup,
                        this.lstCodeGroup,
                        this.lstProcessType
                    ]"
                    :update_paras="[
                    ]"
                    @onSelectionChanged ="selectionGrid" 
                    @onRowPrepared="onRowPrepared"
                  />
                </v-col>
                <v-col cols="12" v-show="selectedTab == 'tabSummary'"> 
                  <DataGridView
                    v-show="dateType=='tmp'"
                    ref="gridTmp"
                    :header="header_Tmp"
                    select_mode="Single"
                    :auto_load="true"
                    :max_height="this.windowHeight - 350"
                    sel_procedure="AC_SEL_6090110_SUMMARY"
                    upd_procedure=""
                    :filter_paras="[
                        this.selectedCompany,
                        this.lstBizPlace,
                        this.frm_month,
                        this.to_month,
                        this.txtPLPK,
                        this.txtAccountCode,
                        this.lstTypeGroup,
                        this.lstCodeGroup,
                        this.lstProcessType
                    ]"
                    :update_paras="[
                    ]"
                  />
              </v-col>
              <v-col cols="12" v-show="selectedTab == 'tabDetail'"> 
                  <DataGridView
                    ref="gridDetail"
                    :header="header_Dtl"
                    select_mode="Single"
                    :auto_load="true"
                    :max_height="this.windowHeight - 350"
                    sel_procedure="AC_SEL_6090110_DETAIL"
                    upd_procedure=""
                    :filter_paras="[
                        this.selectedCompany,
                        this.lstBizPlace,
                        this.frm_month,
                        this.to_month,
                        this.txtPLPK,
                        this.txtAccountCode,
                        this.lstTypeGroup,
                        this.lstCodeGroup,
                        this.lstProcessType
                    ]"
                    :update_paras="[
                    ]"
                  />
              </v-col>
          </v-row> 
        </v-col>
      </v-row>
    <!-- Data Table -->
    <account-dialog ref="accountDialog"  @returnAccountInfo="mappingAccount"></account-dialog>
    <pl-unit-dialog ref="plUnitDialog" @returnPlUnitInfo="mappingPlUnit"></pl-unit-dialog> 
    <alert-dialog ref="alertDialog"></alert-dialog>
  </v-container>
</template>   

<script>
/*==================================================================== BEGIN IMPORT COMPONENT ======================================================================================*/
    import ConfirmDialog                    from "@/components/dialog/ConfirmDialog";  
    import AlertDialog                      from "@/components/dialog/AlertDialog";  
    import DateControl                      from '@/components/control/DateControl';
    import moment                           from "moment";
/*==================================================================== END IMPORT COMPONENT & BEGIN export default==================================================================*/  

export default { 
  layout: "default",
  middleware: "user", 

  components: {
    ConfirmDialog, 
    AlertDialog, 
    DateControl,
    accountDialog: () => import("@/components/dialog/AccountDialog"),
    PlUnitDialog: () => import("@/components/dialog/PlUnitDialog"),
    ItemAccGroupDialog: () => import("@/components/dialog/ItemAccGroupDialog"),
  },

  data: () => ({
    selectedCompany: "",
    companyList: [],
    lstBizPlace : "",
    bizPlaceList : [],
    frm_month :"",
    to_month :"",
    txtPLCD: "",
    txtPLNM: "",
    txtPLPK: "",
    txtAccountPK: "",
    txtAccountCode: "",
    txtAccountName: "",
    typeGroupList: [],
    lstTypeGroup: "",
    codeGroupList : [],
    lstCodeGroup: '', 
    //processTypeList : [],
    lstProcessType: "", 
    l_data : 0,
    mst_PK : null,
    selectedTab: "",
    header_Month: [],
    header_Name: [],
    dateType : "tmp",

  }),
  async created() {
    this.selectedCompany = this.user.TCO_COMPANY_PK;
    this.getCompanyList();
    this.getCommonCode();
  },
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    processTypeList() {
      return [
        { CODE: "BEFORE", NAME: this.$t("before_process") },
        { CODE: "AFTER", NAME: this.$t("after_process") },
      ];
    },
    header_Tmp() {
      const self = this;
      return [
        { dataField: "PL_CD", caption: this.$t("cost_center"), width:"120"},
        { dataField: "PL_NM", caption: this.$t("cost_center_nm"), width:"180"}, //, groupAll:true
        { dataField: "CODE_TYPE_NM", caption: this.$t("cost_grp"), width:"150"},			              
        { dataField: "AC_CD", caption: this.$t("ac_cd") , width:"120"},		              
        { dataField: "AC_NM", caption: this.$t("ac_nm") , width:"180"},		              
        { dataField: "TOTAL", caption: this.$t("total"), dataType: 'number', formatFloat: 2,  width:"120"},	
        { dataField: "MONTH_01", caption: this.$t("jan"), dataType: 'number', formatFloat: 2,  width:"100"},	 
        { dataField: "MONTH_02", caption: this.$t("feb"), dataType: 'number', formatFloat: 2,  width:"100"},	 
        { dataField: "MONTH_03", caption: this.$t("mar"), dataType: 'number', formatFloat: 2,  width:"100"},	    
        { dataField: "MONTH_04", caption: this.$t("apr"), dataType: 'number', formatFloat: 2,  width:"100"},	    
        { dataField: "MONTH_05", caption: this.$t("may"), dataType: 'number', formatFloat: 2,  width:"100"},	    
        { dataField: "MONTH_06", caption: this.$t("jun"), dataType: 'number', formatFloat: 2,  width:"100"},	   
        { dataField: "MONTH_07", caption: this.$t("july"), dataType: 'number', formatFloat: 2,  width:"100"},	 
        { dataField: "MONTH_08", caption: this.$t("aug"), dataType: 'number', formatFloat: 2,  width:"100"},	 
        { dataField: "MONTH_09", caption: this.$t("sep"), dataType: 'number', formatFloat: 2,  width:"100"},	    
        { dataField: "MONTH_10", caption: this.$t("oct"), dataType: 'number', formatFloat: 2,  width:"100"},	    
        { dataField: "MONTH_11", caption: this.$t("nov"), dataType: 'number', formatFloat: 2,  width:"100"},	    
        { dataField: "MONTH_12", caption: this.$t("dec"), dataType: 'number', formatFloat: 2,  width:"100"},	                   	                 
      ]
    }, 
    header_Dtl() {
      const self = this;
      return [
        { dataField: "STD_YMD", caption: this.$t("date"), width:"120", dataType: "date", format: this.curLang.DATE_FORMAT},
        { dataField: "PL_CD", caption: this.$t("cost_center"), width:"120"},
        { dataField: "PL_NM", caption: this.$t("cost_center_nm"), width:"180"}, //, groupAll:true
        { dataField: "CODE_TYPE_NM", caption: this.$t("cost_grp"), width:"100"},			              
        { dataField: "AC_CD", caption: this.$t("ac_cd") , width:"120"},		              
        { dataField: "AC_NM", caption: this.$t("ac_nm") , width:"180"},		              
        { dataField: "TAC_HGTRH_PK", caption: this.$t("seq"), width:"100"},	 			              
        { dataField: "REMARK", caption: this.$t("remark") , width:"120"},	
        { dataField: "AMOUNT", caption: this.$t("book_amt"), dataType: 'number', formatFloat: 2,  width:"120", summaryType: "sum",},	              
        { dataField: "ITEM_CODE", caption: this.$t("item_cd") , width:"200"},		              
        { dataField: "ITEM_NAME", caption: this.$t("item_nm"), width:"100"},	                    	                 
      ]
    }, 
  },
  watch: { 
    txtAccountName(val){
      if(val){
          this.txtAccountCode = val;
      }
    },
    frm_month: function(val){
        if(val){
            this.getHeaderList(val);
        }
    },
  },
  methods: {
    async getCommonCode() {
      const commoncode = await this._getCommonCode2(
                  ["ACT00002"],
                  this.user.TCO_COMPANY_PK
                  );
      this.typeGroupList = commoncode[0];
       //list col_rpt
      const dso_col_rpt_list = { 
                          type: 'list', selpro: 'SYS_SEL_LIST_CODEGRP', 
                          para: [this.user.PK] }
      this.codeGroupList = await this._dsoCall(dso_col_rpt_list, 'select', false)
      //biz place
      this.bizPlaceList = [];
       const dso_bizplace_list = {
                          type: 'list',
                          selpro: 'SYS_SEL_BIZ_PLACE_V2',
                          para: [this.user.TCO_COMPANY_PK,  this.user.PK]
                            }
      this.bizPlaceList = await this._dsoCall(dso_bizplace_list, 'select', false)
    },
    async onClickButton(obj)
    {
      switch(obj)
        { 
            case 'btnOnSearch':
                this.$refs.gridSum.loadData();
                this.$refs.gridDetail.loadData(); 
                this.display = true;
                this.dateType = "data";
            break; 
            case 'btnPrint':
              this.onReport();
            break;
            
        }
    },
    selectionGrid(e) {
        this.selectedRowsData = e.selectedRowsData;
    },
    onRowPrepared(e) {
        if (e.rowType == "data") { 
            if ( e.data.TAC_CODE_GROUP_RPT_PK == null)
            {
                  e.rowElement.style.fontWeight = "bold";
            }
            if (e.data.GROUP_COL == null) 
            {
                  e.rowElement.style.backgroundColor = "#fcdb77";
            }

        }
    },
    /*-------openPLDialog ---------------*/
      openPlUnitDialog() {
          this.$refs.plUnitDialog.dialogIsShow = true;
      },
      /*-------mappingPL Common pl ---------------*/
      mappingPlUnit(item) {
          // console.log(item);
          this.txtPLCD = item.PL_CD;
          this.txtPLNM = item.PL_CD_NM;
          this.txtPLPK = item.PK;
      },
      onClearPL() {
          this.txtPLCD = '';
          this.txtPLNM = '';
          this.txtPLPK = ''; 
      },
      /*---------------openAccountDialog--------------------- */
      openAccountDialog() {
          this.$refs.accountDialog.dialogIsShow = true;
      },
      /*----------------mapping/Clear Account---------------------*/
      mappingAccount(item) {
          this.txtAccountCode = item.AC_CD;
          this.txtAccountName = item.AC_CD + ' - ' + item.AC_NM;
          this.txtAccountPK = item.PK;
      },
      onClearACC() {
          this.txtAccountCode = '';
          this.txtAccountName = '';
          this.txtAccountPK = '';
      }, 
      async getHeaderList(){
           const dso_month_list = {
                type: "list",
                selpro: "AC_SEL_6090110_HEADER",
                para: [this.frm_month],
            };
            this.header_Month = await this._dsoCall(dso_month_list,"select", false);
            //console.log( this.header_Month)
            if (this.header_Month.length > 0) {
                this.gridSum();
            }
        },
       //===========================================================================================================
       gridSum() {
         // console.log(this.header_Month);
          const self = this;
          let head2 = [];
          self.header1 = [
              { dataField: "PL_CD", caption: this.$t("cost_center"), width:"120"},
              { dataField: "PL_NM", caption: this.$t("cost_center_nm"), width:"180",}, 
              { dataField: "CODE_TYPE_NM", caption: this.$t("cost_grp"), width:"150"},			              
              { dataField: "AC_CD", caption: this.$t("ac_cd") , width:"120"},		              
              { dataField: "AC_NM", caption: this.$t("ac_nm") , width:"180"},		              
              { dataField: "TOTAL", caption: this.$t("total"), dataType: 'number', formatFloat: 2,  width:"120"},	
          ];

          let header_nm_main = "";
          let header_datafield = "";
          for (let i = 0; i < this.header_Month.length; i++) {

              header_nm_main = this.header_Month[i].MON.trim();
              header_datafield = "MONTH_" + this.header_Month[i].MONTH_NO;
          
              head2 = [];
              head2 = [
                  {
                      dataField: header_datafield,
                      caption: this.$t(header_nm_main),
                      editable: false,
                      cssClass: "cell-align-right",
                      width: 100,
                      customizeText: function ({ value }) {
                      return `${self._formatNumber(value, 2)}`;
                      },
                  },
          
              ];
              self.header1 = self.header1.concat(head2);
          }
          self.header_Name = self.header1;
      },
    /* REPORT EXCEL*/
    async onReport() 
      {
        let report_path = "report/60/90/rpt_6090110_Processing_Cost.xlsx";
        let excel = [];
        
        let hiddenCols = [];

        let headerRows = [ ];
        let header1 = ["Cost Center",	"Cost Center Name",	"Cost Group", "Account Code",	"Account Name", "Total"];
        for (let i = 0; i < this.header_Month.length; i++) {
            header1.push(this.header_Month[i].MON.trim())
        }
        headerRows[0]=header1;
        console.log(headerRows);

        let l_print_date = moment().format("DD/MM/YYYY");
        var BizPlace_info   = this.bizPlaceList.find(x => x.PK == this.lstBizPlace); 
        let l_company = BizPlace_info.TEXT;
        let l_address = BizPlace_info.ADDR_NM1;
        let l_month =  "Period : " + moment(this.frm_month).format("MM/YYYY") + ' ~ ' +  moment(this.to_month).format("MM/YYYY");
        excel = [
            {
            sheet: 1,
            insertRange: [
              { range: "A1:V4", data: { COMPANY : l_company, ADDRESS: l_address, PRINT_DATE : l_print_date, MONTH: l_month}},//header
            ],
            insertHeader: [
                {
                    startRow: 6,
                    column: "G", // cái này để copy cell+style ra cho nhung cot phia sau
                    merge: "row",// merge co 3 gia tri: row (merge tren cung 1 dong), column (merge tren cung 1 cot), cross(merge tren duoi theo cot truoc )
                    data: headerRows,
                },
            ],
            insertRows: [
                {
                    startRow: 7,
                    by: "index",
                    column: "G", 
                    proc: "AC_RPT_6090110_SUMMARY",
                    params: [
                          this.selectedCompany,
                          this.lstBizPlace,
                          this.frm_month,
                          this.to_month,
                          this.txtPLPK,
                          this.txtAccountCode,
                          this.lstTypeGroup,
                          this.lstCodeGroup,
                          this.lstProcessType
                        ],
                    totalStyle: { font: { bold: true, size: 12}, 
                                fill: {
                                    type: 'pattern',
                                    pattern:'solid',
                                    fgColor : { argb: 'f7e665'},
                                    bgColor : { argb: 'f7e665'}
                                  } 
                              },
                },
            ],
            },
        ];
        const res = await this.$axios.$get("/dso/makereport", {
            responseType: "blob",
            params: { template: report_path, excel: JSON.stringify(excel) },
        });

        let file_nm =
            "rpt_6090110_Processing_Cost" + "_" + this.user.USER_ID + ".xlsx";
        if (res && res.size > 0) {
            this._ExcelSaveAs(res, file_nm);
        } else {
            this.showNotification(
            "danger",
            this.$t("fail_to_export_report"),
            "",
            4000
            );
        }
    },
    async getCompanyList() {
      const dso = {
        type: "list",
        selpro: "SYS_SEL_LIST_COMPANY",
        para: [this.user.PK]
      };
      const result = await this._dsoCall(dso, "select", false);
      if (result) {
        this.companyList = result;
      } else {
        this.companyList = [];
      }
    }
  }
};
</script>
