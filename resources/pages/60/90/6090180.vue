<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">
        <v-row no-gutters class=" pl-2 pt-2"> 
          <v-col cols="12">
            <v-card>
              <v-container fluid class="pt-0">
                  <v-row dense>
                    <v-col cols="3" class="pl-3">
                      <BaseSelect outlined :label="$t('company')" v-model="selectedCompany" :lstData="companyList" item-text="TEXT" item-value="PK"/>
                    </v-col>
                    <v-col cols="2" class="pl-3">
                      <BaseSelect outlined :label="$t('biz_place')" v-model="lstBizPlace" :lstData="bizPlaceList" item-text="TEXT" item-value="PK" />
                    </v-col>
                    <v-col cols="1" class="pl-3">
                      <BaseDatePicker outlined v-model="frm_month" :label="$t('frm_month')" month start></BaseDatePicker>
                    </v-col>
                    <v-col cols="1" class="pl-3">
                      <BaseDatePicker outlined v-model="to_month" :label="$t('to_month')" month default></BaseDatePicker>
                    </v-col>
                    <v-col cols="2" class="pl-3">
                      <BaseSelect outlined :label="$t('biz_center')" v-model="lstBizCenter" :lstData="bizCenterList" item-text="NAME" item-value="PK" />
                    </v-col>
                    <v-col cols="" class="pl-3">
                            <BaseInput outlined :label="$t('')" v-model="txtBookCurrency" disabled/>
                        </v-col>
                    <v-col cols="2">
                        <div class="d-flex justify-end">
                          <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="onClickButton('btnOnSearch')" :disabled="isProcessing" />  
                          <BaseButton icon_type="excel" :btn_text="$t('excel')" @onclick="onClickButton('btnPrint')" :disabled="isProcessing" />
                        </div>
                    </v-col>
                  </v-row>
              </v-container>
            </v-card>
          </v-col>
      </v-row> 
      <v-row dense>
        <v-col cols="12"> 
          <v-row>
              <v-col cols="12"> 
                  <DataGridView
                    v-show="dateType=='data'"
                    ref="gridData"
                    :header="header_Name"
                    select_mode="Single"
                    :auto_load="true"
                    :max_height="this.windowHeight - 350"
                    sel_procedure="AC_SEL_6090180"
                    upd_procedure=""
                    :filter_paras="[
                        this.selectedCompany,
                        this.lstBizPlace,
                        this.frm_month,
                        this.to_month,
                        this.lstBizCenter
                    ]"
                    :update_paras="[
                    ]"
                    @onSelectionChanged ="selectionGrid" 
                    @onRowPrepared="onRowPrepared"
                  />
                </v-col>
                <v-col cols="12"> 
                  <DataGridView
                    v-show="dateType=='tmp'"
                    ref="gridTmp"
                    :header="header_Tmp"
                    select_mode="Single"
                    :auto_load="true"
                    :max_height="this.windowHeight - 350"
                    sel_procedure="AC_SEL_6090180"
                    upd_procedure=""
                    :filter_paras="[
                        this.selectedCompany,
                        this.lstBizPlace,
                        this.frm_month,
                        this.to_month,
                        this.lstBizCenter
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
    <!-- <pl-unit-dialog ref="plUnitDialog" @returnPlUnitInfo="mappingPlUnit"></pl-unit-dialog>  -->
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
    lstBizCenter : "",
    bizCenterList : [],
    txtBookCurrency : "",
    txtAccountPK: "",
    txtAccountCode: "",
    txtAccountName: "",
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
        { dataField: "PL_CD", caption: this.$t("pl_cd"), width:"120"},
        { dataField: "GROUP", caption: this.$t("group"), width:"150"},			              
        { dataField: "ITEM_CD", caption: this.$t("item_cd") , width:"120"},		              
        { dataField: "ITEM_NM", caption: this.$t("item_nm") , width:"180"},		              
        { dataField: "UOM", caption: this.$t("uom"), width:"50"},	
        {
            dataField: "",
            caption: this.$t("-"),
            columns: [{
                    dataField: "QTY",
                    caption: this.$t("qty"),
                    dataType: 'number',
                    formatFloat: 2,
                },
                {
                    dataField: "UNIT_PRICE",
                    caption: this.$t("unit_price"),
                    dataType: 'number',
                    formatFloat: 2,
                },
                {
                    dataField: "AMOUNT",
                    caption: this.$t("amount"),
                    dataType: 'number',
                    formatFloat: 2,
                }
            ]
        },	
         { dataField: "", caption: this.$t("-"), width:"120"},	                    	                 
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
            ["ACBG0040"],
            this.selectedCompany
        );
        const result = commoncode[0];
        result.forEach(e => {
            if (e.DEF_YN == "Y") {
                this.txtBookCurrency = e.CODE;
            }
        });
      //biz place
      this.bizPlaceList = [];
       const dso_bizplace_list = {
                          type: 'list',
                          selpro: 'SYS_SEL_BIZ_PLACE_V2',
                          para: [this.user.TCO_COMPANY_PK,  this.user.PK]
                            }
      this.bizPlaceList = await this._dsoCall(dso_bizplace_list, 'select', false);

      // biz center
      const dso_bizcenter_list = {
                          type: 'list',
                          selpro: 'AC_SEL_BIZ_BY_COMPANY',
                          para: [this.selectedCompany]
                          }
      this.bizCenterList = await this._dsoCall(dso_bizcenter_list, 'select', false)
    },
    async onClickButton(obj)
    {
      switch(obj)
        { 
            case 'btnOnSearch':
                this.$refs.gridData.loadData();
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
        // if (e.rowType == "data") { 
        //     if ( e.data.TAC_CODE_GROUP_RPT_PK == null)
        //     {
        //           e.rowElement.style.fontWeight = "bold";
        //     }
        //     if (e.data.GROUP_COL == null) 
        //     {
        //           e.rowElement.style.backgroundColor = "#fcdb77";
        //     }

        // }
    },
    /*-------openPLDialog ---------------*/
      // openPlUnitDialog() {
      //     this.$refs.plUnitDialog.dialogIsShow = true;
      // },
      /*-------mappingPL Common pl ---------------*/
      // mappingPlUnit(item) {
      //     // console.log(item);
      // },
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
                selpro: "AC_SEL_6090180_HEADER",
                para: [this.frm_month, this.to_month],
            };
            this.header_Month = await this._dsoCall(dso_month_list,"select", false);
            //console.log( this.header_Month)
            if (this.header_Month.length > 0) {
                this.gridData();
            }
        },
       //===========================================================================================================
       gridData() {
         // console.log(this.header_Month);
          const self = this;
          let head2 = [];
          self.header1 = [
              { dataField: "PL_NM", caption: this.$t("pl_cd"), width:"120",  allowMerge: true}, 
              { dataField: "GRP_NM", caption: this.$t("group"), width:"150"},			              
              { dataField: "ITEM_CODE", caption: this.$t("item_cd") , width:"120"},		              
              { dataField: "ITEM_NAME", caption: this.$t("item_nm") , width:"180"},		              
              { dataField: "UOM", caption: this.$t("uom"), width:"50"},	
          ];

          

          let header_nm_main = "";
          let header_datafield_qty = "";
          let header_datafield_up = "";
          let header_datafield_amt = "";
          for (let i = 0; i < this.header_Month.length; i++) {

              header_nm_main = this.header_Month[i].MONTHS.trim();
              header_datafield_qty = "MONTH_QTY_"    + this.header_Month[i].MONTH_NO;
              header_datafield_up  = "MONTH_PRICE_"  + this.header_Month[i].MONTH_NO;
              header_datafield_amt = "MONTH_AMOUNT_" + this.header_Month[i].MONTH_NO;
          
              head2 = [];
              head2 = [
                  {
                     dataField: "",
                      caption: this.$t(header_nm_main),
                      columns: [{
                              dataField: header_datafield_qty,
                              caption: this.$t("qty"),
                              editable: false,
                              dataType: 'number',
                              formatFloat: 0,
                          },
                          {
                              dataField: header_datafield_up,
                              caption: this.$t("unit_price"),
                              dataType: 'number',
                              formatFloat: 2,
                          },
                          {
                              dataField:  header_datafield_amt,
                              caption: this.$t("amount"),
                              dataType: 'number',
                              formatFloat: 2,
                          }
                      ]
                  },
          
              ];
              self.header1 = self.header1.concat(head2);
          }
          self.header_Name = self.header1;
      },
    /* REPORT EXCEL*/
    async onReport() 
      {
        let report_path = "report/60/90/rpt_6090180_Product_In_Month.xlsx";
        let excel = [];
        let header_datafield_qty = "";
        let header_datafield_up = "";
        let header_datafield_amt = "";
        let hiddenCols = [];

        let headerRows = [];
        let header1 = ["PL",	"Group",	"Item Code", "Item Name",	"Uom"];
        let header2 = ["",	"",	"", "",	""];
        for (let i = 0; i < this.header_Month.length; i++) {
            header1.push(this.header_Month[i].MONTHS.trim());
            header1.push("");
            header1.push("");
            header1.push("");

            header2.push("Qty");
            header2.push("Price");
            header2.push("Amount");
            header2.push("%");
            
            header_datafield_qty = "MONTH_QTY_"    + this.header_Month[i].MONTH_NO;
            header_datafield_up  = "MONTH_PRICE_"  + this.header_Month[i].MONTH_NO;
            header_datafield_amt = "MONTH_AMOUNT_" + this.header_Month[i].MONTH_NO;
        }
        headerRows.push(header1);
        headerRows.push(header2);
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
                    column: "F", // cái này để copy cell+style ra cho nhung cot phia sau
                    merge: "cross",// merge co 3 gia tri: row (merge tren cung 1 dong), column (merge tren cung 1 cot), cross(merge tren duoi theo cot truoc )
                    data: headerRows,
                },
            ],
            insertRows: [
                {
                    startRow: 8,
                    by: "index",
                    column: "F", 
                    proc: "AC_RPT_6090180",
                    params: [
                          this.selectedCompany,
                          this.lstBizPlace,
                          this.frm_month,
                          this.to_month,
                          this.lstBizCenter,
                        ],  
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
