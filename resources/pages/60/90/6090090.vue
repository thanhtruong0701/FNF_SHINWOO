<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">
        <v-row no-gutters class=" pl-2 pt-2"> 
          <v-col cols="12">
            <v-card>
              <v-container fluid class="pt-0">
                  <v-row dense>
                      <v-col cols="4" class="pl-3">
                        <BaseSelect outlined :label="$t('company')" v-model="selectedCompany" :lstData="companyList" item-text="TEXT" item-value="PK"/>
                      </v-col>
                      <v-col cols="2" class="pl-3">
                        <BaseSelect outlined :label="$t('biz_place')" v-model="lstBizPlace" :lstData="bizPlaceList" item-text="TEXT" item-value="PK" />
                      </v-col>
                      <v-col cols="2" class="pl-3">
                        <BaseSelect outlined :label="$t('status')" v-model="lstStatus" :lstData="statusList" item-text="TEXT" item-value="PK" />
                      </v-col>
                      <v-col cols="2" class="pl-3">
                        <BaseInput outlined :label="$t('allocation')" v-model="txtAllocation"/>
                      </v-col>
                      <v-col cols="2">
                          <div class="d-flex justify-end">
                            <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="onClickButton('btnOnSearch')" :disabled="isProcessing" />  
                            <BaseButton icon_type="print" :btn_text="$t('excel')" @onclick="onClickButton('btnPrint')" :disabled="isProcessing" />
                          </div>
                      </v-col>
                  </v-row>
                  <v-row dense>
                    <v-col cols="1" class="pl-3 pt-2">
                      <BaseDatePicker outlined v-model="dt_month" :label="$t('dt_month')" month default></BaseDatePicker>
                    </v-col>
                    <v-col cols="3" class="pl-3 pt-2">
                      <BaseInput outlined :label="$t('account_name')" ref="txtAccountName" v-model="txtAccountName" :placeholder="$t('doubleclick_to_get_data')" @dblClick="openAccountDialog">
                      <!-- <v-text-field outlined ref="txtAccountName" dense hide-details readonly :placeholder="$t('doubleclick_to_get_data')" :label="$t('account_name')" @dblclick="openAccountDialog" v-model="txtAccountName"> -->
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
                      <!-- </v-text-field> -->
                      </BaseInput>
                    </v-col>
                    <v-col cols="2" class="pl-3 pt-2">
                      <!-- <v-text-field outlined dense hide-details readonly :placeholder="$t('doubleclick_to_get_data')" @dblclick="openPlUnitDialog"  :label="$t('pl_code')" v-model="txtPLNM_CM"  @keypress.enter="onSearch"> -->
                      <BaseInput outlined :label="$t('pl_code')" v-model="txtPLNM_CM" :placeholder="$t('doubleclick_to_get_data')" @dblClick="openPlUnitDialog">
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
                       </BaseInput>
                      <!-- </v-text-field> -->
                    </v-col>
                    <v-col cols="2" class="pl-3 pt-2">
                      <!-- <v-text-field dense hide-details readonly :placeholder="$t('doubleclick_to_get_data')" @dblclick="openPlUnitDialog2"  :label="$t('pl_direct_code')" v-model="txtPLNM_DR"  @keypress.enter="onSearch"> -->
                      <BaseInput outlined :label="$t('pl_direct_code')" v-model="txtPLNM_DR" :placeholder="$t('doubleclick_to_get_data')" @dblClick="openPlUnitDialog2">  
                        <template v-slot:append>
                          <v-tooltip bottom>
                            <template v-slot:activator="{ on }">
                              <v-icon v-on="on" :color="currentTheme" @click="openPlUnitDialog2">mdi-window-restore</v-icon>
                            </template>
                            <span>{{ $t('show_direct_pl') }}</span>
                          </v-tooltip>
                          <v-tooltip bottom>
                            <template v-slot:activator="{ on }">
                              <v-icon v-on="on" :color="currentTheme" @click="onClearPLDR">mdi-eraser</v-icon>
                            </template>
                            <span>{{ $t('reset') }}</span>
                          </v-tooltip>
                        </template>
                      <!-- </v-text-field> -->
                      </BaseInput>
                    </v-col>
                    <v-col cols="2" class="pl-3">
                      <BaseInput outlined :label="$t('seq')" v-model="txtSeq"/>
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
                    ref="gridData"
                    :header="[
                      {
                        dataField: 'PL_CD',
                        caption: this.$t('pl_cd'),
                        allowEditing: false,
                        allowMerge: true
                      },
                      {
                        dataField: 'PL_NM',
                        caption: this.$t('pl_nm'),
                        allowEditing: false,
                        allowMerge: true
                      },
                      {
                        dataField: 'AC_CD',
                        caption: this.$t('acc_cd'),
                        allowEditing: false,
                        allowMerge: true
                      },
                      {
                        dataField: 'AC_NM',
                        caption: this.$t('acc_nm'),
                        allowEditing: false,
                        allowMerge: true
                      },
                      {
                        dataField: 'CCY',
                        caption: this.$t('ccy'),
                        allowEditing: false,
                        allowMerge: true
                      },
                      {
                        dataField: 'AMOUNT',
                        caption: this.$t('amount'),
                        allowEditing: false,
                        allowMerge: true,
                        dataType: 'number',
                        formatFloat: 2,
                      },
                      {
                        dataField: 'CRITARIE',
                        caption: this.$t('allocation_crt'),
                        allowEditing: false,
                      },
                      {
                        dataField: 'DIRECT_PL_CD',
                        caption: this.$t('pl_cd'),
                        allowEditing: false,
                      },
                      {
                        dataField: 'DIRECT_PL_NM',
                        caption: this.$t('pl_nm'),
                        allowEditing: false,
                      },
                      {
                        dataField: 'RATIO', 
                        caption: this.$t('ratio'),
                        allowEditing: false,
                        dataType: 'number',
                        formatFloat: 2,
                      },
                      {
                        dataField: 'AMOUNT_PER', 
                        caption: this.$t('allo_amt'),
                        allowEditing: false,
                        dataType: 'number',
                        formatFloat: 2,
                        summaryType: 'sum',
                      }
                    ]"
                    select_mode="Single"
                    :auto_load="true"
                    :max_height="this.windowHeight - 350"
                    sel_procedure="AC_SEL_6090090"
                    upd_procedure=""
                    :filter_paras="[
                        this.selectedCompany,
                        this.lstBizPlace,
                        this.dt_month,
                        this.txtAllocation,
                        this.txtAccountCode,
                        this.lstStatus,
                        this.txtSeq,
                        this.txtPLPK_CM,
                        this.txtPLPK_DR
                    ]"
                    :update_paras="[
                    ]"
                    @onSelectionChanged ="selectionGrid" 
                  />
              </v-col>
          </v-row> 
        </v-col>
      </v-row>
    <!-- Data Table -->
    <account-dialog ref="accountDialog"  @returnAccountInfo="mappingAccount"></account-dialog>
    <pl-unit-dialog ref="plUnitDialog" @returnPlUnitInfo="mappingPlUnit"></pl-unit-dialog> 
    <pl-unit-dialog ref="plUnitDialog2" @returnPlUnitInfo="mappingPlUnitDR"></pl-unit-dialog> 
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
  },

  data: () => ({
    selectedCompany: "",
    companyList: [],
    lstBizPlace : "",
    bizPlaceList : [],
    dt_month :"",
    txtAllocation : "",
    txtSeq : "",
    lstStatus : "",
    //statusList : [],
    txtPLCD_CM: "",
    txtPLNM_CM: "",
    txtPLPK_CM: "",
    txtAccountPK: "",
    txtAccountCode: "",
    txtAccountName: "",
    txtPLCD_DR: "",
    txtPLNM_DR: "",
    txtPLPK_DR: "",


    l_data : 0,
    mst_PK : null,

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
    statusList() {
      return [
        { PK: "", TEXT: this.$t("select_all") },
        { PK: "2", TEXT: this.$t("confirmed") },
        { PK: "0", TEXT: this.$t("approved") },
      ];
    },
  },
  watch: { 
    txtAccountName(val){
      if(val){
          this.txtAccountCode = val;
      }
    }
  },
  methods: {
    async getCommonCode() {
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
                this.$refs.gridData.loadData();
            break; 
            case 'btnPrint':
              this.onReport();
            break;
            
        }
    },
    selectionGrid(e) {
        this.selectedRowsData = e.selectedRowsData;
    },
    /*-------openPLDialog ---------------*/
      openPlUnitDialog() {
          this.$refs.plUnitDialog.dialogIsShow = true;
      },
      /*-------mappingPL Common pl ---------------*/
      mappingPlUnit(item) {
          // console.log(item);
          this.txtPLCD_CM = item.PL_CD;
          this.txtPLNM_CM = item.PL_CD_NM;
          this.txtPLPK_CM = item.PK;
      },
      onClearPL() {
          this.txtPLCD_CM = '';
          this.txtPLNM_CM = '';
          this.txtPLPK_CM = ''; 
      },
      /*-------openPLDialog direct ---------------*/
      openPlUnitDialog2() {
          this.$refs.plUnitDialog2.dialogIsShow = true;
      },
      /*-------mappingPL direct pl ---------------*/
      mappingPlUnitDR(item) {
          this.txtPLCD_DR = item.PL_CD;
          this.txtPLNM_DR = item.PL_CD_NM;
          this.txtPLPK_DR = item.PK;
      },
      onClearPLDR() {
          this.txtPLCD_DR = '';
          this.txtPLNM_DR = '';
          this.txtPLPK_DR = ''; 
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
    /* REPORT EXCEL*/
    async onReport() 
      {
        let p_param = [this.selectedCompany, this.lstBizPlace, this.dt_month, this.txtAllocation, this.txtAccountCode, this.lstStatus ,this.txtSeq, this.txtPLPK_CM, this.txtPLPK_DR];
        let report_path = "";
        let report_name = "";
        let excel = [];
        var BizPlace_info   = this.bizPlaceList.find(x => x.PK == this.lstBizPlace); 
        let l_company = BizPlace_info.TEXT;
        let l_month =  "Month : " + moment(this.dt_month).format("MM/YYYY");
        
          report_path = "report/60/90/rpt_6090090_Allocate_Common_Inq.xlsx";
          report_name = "rpt_6090090_Allocate_Common_Inq" +"_"+this.user.USER_ID+".xlsx"; 

            excel = [
                //sheet1
                {
                  sheet: 1,
                  insertRange: [
                      { range: "A1:V4", data: {COMPANY : l_company, MONTH : l_month}},//header
                  ],
                  insertRows: [
                      {
                      startRow: 8,
                        proc: "AC_RPT_6090090",
                        params: [...p_param],
                        stringColumns: ["GRP_NM", "COMPANY"],
                        subStyle: { font: { bold: true, size: 11 }, 
                                fill: {
                                    type: 'pattern',
                                    pattern:'solid',
                                    fgColor : { argb: 'b5fcb5'},
                                    bgColor : { argb: 'b5fcb5'}
                                  } },
                        totalStyle: { font: { bold: true, size: 12}, 
                                fill: {
                                    type: 'pattern',
                                    pattern:'solid',
                                    fgColor : { argb: 'f7e665'},
                                    bgColor : { argb: 'f7e665'}
                                  } },
                      },
                  ],
                },
            ];

            if (!report_path) {
                this.showNotification(
                "danger",
                this.$t("please_select_report"),
                "",
                4000
            );
            return;
        }
        const res = await this.$axios.$get('/dso/makereport', { responseType: "blob", params:{ template:  report_path ,excel: JSON.stringify(excel)  } }  );
        if(res && res.size > 0){
            this._ExcelSaveAs(res, report_name); 
        } else {
            this.showNotification( "danger", this.$t("fail_to_export_report"), "", 4000 );
        }
        this.isProcessing = false;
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
