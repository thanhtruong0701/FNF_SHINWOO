<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">
        <v-row no-gutters class=" pl-2 pt-2"> 
          <v-col cols="12">
            <v-card>
              <v-container fluid class="pt-0">
                  <v-row dense>
                      <v-col cols="2" class="pl-3 pt-2">
                        <BaseSelect :label="$t('company')" v-model="selectedCompany" :lstData="companyList" item-text="TEXT" item-value="PK"/>
                      </v-col>
                      <v-col cols="2" class="pl-3 pt-2">
                        <BaseSelect :label="$t('biz_place')" v-model="lstBizPlace" :lstData="bizPlaceList" item-text="TEXT" item-value="PK" />
                      </v-col>
                      <v-col cols="1" class="pl-3 pt-2">
                        <BaseDatePicker v-model="dt_month" :label="$t('month')" month default></BaseDatePicker>
                      </v-col>
                      <v-col cols="2" class="pl-3 pt-2">
                        <BaseSelect :label="$t('wh_name')" v-model="selectedWH" :lstData="wareHouseList" item-text="NAME" item-value="PK" :text_all="$t('all')"/>
                      </v-col>
                      <v-col cols="3" class="pl-3 pt-2">
                            <v-text-field dense hide-details readonly :placeholder="$t('doubleclick_to_get_data')" :label="$t('item')" @dblclick="openGroupItemtDialog" v-model="txtItemName">
                                <template v-slot:append>
                                    <v-tooltip bottom>
                                        <template v-slot:activator="{ on }">
                                            <v-icon v-on="on" :color="currentTheme" @click="openGroupItemtDialog">mdi-window-restore</v-icon>
                                        </template>
                                        <span>{{ $t('show_item') }}</span>
                                    </v-tooltip>
                                    <v-tooltip bottom>
                                        <template v-slot:activator="{ on }">
                                            <v-icon v-on="on" :color="currentTheme" @click="onClearItem">mdi-eraser</v-icon>
                                        </template>
                                        <span>{{ $t('reset') }}</span>
                                    </v-tooltip>
                                </template>
                            </v-text-field>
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
                    ref="gridData"
                    :header="headers"
                    select_mode="Single"
                    :auto_load="true"
                    :gridexpandAll="true"
                    :max_height="this.windowHeight - 250"
                    sel_procedure="AC_SEL_6090150"
                    upd_procedure=""
                    :filter_paras="[
                        this.selectedCompany,
                        this.lstBizPlace,
                        this.dt_month,
                        this.txtItem_PK,
                        this.selectedWH,
                    ]"
                    :update_paras="[
                    ]"
                    :filterRow="true"
                    @onSelectionChanged ="selectionGrid" 
                    @cellDblClick="onPopUp"
                  />
              </v-col>
          </v-row> 
           <!-- Pop Up MAT-->
          <v-dialog v-model="dlg_View_MAT" width="1200">
              <v-card-title class="headline primary-gradient white--text py-2"> 
                      <span>{{ $t("pop_up_mat", "common") }}</span>
                      <v-spacer></v-spacer>
                      <v-icon dark @click="dlg_View_MAT = false">mdi-close-thick</v-icon>
              </v-card-title>
              <v-card class="pl-5 pr-5">
                  <v-row> 
                      <v-col cols="12">
                          <DataGridView
                          ref="grid_Pop_Mat"
                          :header="[
                              {
                                  dataField: 'ITEM_CODE',
                                  caption: this.$t('item_code'),
                              },
                              {
                                  dataField: 'WH_ID',
                                  caption: this.$t('wh_id'),
                                  allowEditing: false,
                              },
                              {
                                  dataField: 'PL',
                                  caption: this.$t('pl'),
                                  allowEditing: false
                              },
                              {
                                  dataField: 'BEGIN_QTY',
                                  caption: this.$t('begin_qty'),
                                  allowEditing: false,
                                  dataType: 'number',
                                  formatFloat: 2,
                                  summaryType:'sum',
                              },
                              {
                                  dataField: 'BEGIN_AMT',
                                  caption: this.$t('begin_amt'),
                                  allowEditing: false,
                                  dataType: 'number',
                                  formatFloat: 2,
                                  summaryType:'sum',
                              },
                              {
                                  dataField: 'IN_QTY',
                                  caption: this.$t('in_qty'),
                                  dataType: 'number',
                                  formatFloat: 2,
                                  summaryType:'sum',
                              },
                              {
                                  dataField: 'IN_AMT',
                                  caption: this.$t('in_amt'),
                                  allowEditing: false,
                                  dataType: 'number',
                                  formatFloat: 2,
                                  summaryType:'sum',
                              },
                              {
                                  dataField: 'OUT_QTY', 
                                  caption: this.$t('out_qty'),
                                  allowEditing: false,
                                  dataType: 'number',
                                  formatFloat: 2,
                                  summaryType:'sum',
                              },
                              {
                                  dataField: 'OUT_AMT', 
                                  caption: this.$t('out_amt'),
                                  allowEditing: false,
                                  dataType: 'number',
                                  formatFloat: 2,
                                  summaryType:'sum',
                              },
                              {
                                  dataField: 'END_QTY', 
                                  caption: this.$t('end_qty'),
                                  allowEditing: false,
                                  dataType: 'number',
                                  formatFloat: 2,
                                  summaryType:'sum',
                              },
                              {
                                  dataField: 'END_AMT', 
                                  caption: this.$t('end_amt'),
                                  allowEditing: false,
                                  dataType: 'number',
                                  formatFloat: 2,
                                  summaryType:'sum',
                              }
                          ]"
                          select_mode="Single"
                          :auto_load="false"
                          :max_height="limitHeightPopUp"
                          sel_procedure="AC_SEL_6090150_POPUP_MAT"
                          :filter_paras="[
                              this.l_tac_stock_closing_pk, 
                          ]"
                          :update_paras="[
                          ]" />
                      </v-col>
                  </v-row>  
              </v-card>
          </v-dialog>
          <!-- Pop Up MAT-->
          <v-dialog v-model="dlg_View_GC" width="1200">
              <v-card-title class="headline primary-gradient white--text py-2"> 
                      <span>{{ $t("pop_up_gc", "common") }}</span>
                      <v-spacer></v-spacer>
                      <v-icon dark @click="dlg_View_GC = false">mdi-close-thick</v-icon>
              </v-card-title>
              <v-card class="pl-5 pr-5">
                  <v-row> 
                      <v-col cols="12">
                          <DataGridView
                          ref="grid_Pop_GC"
                          :header="[
                              {
                                  dataField: 'CODE_TYPE_NM',
                                  caption: this.$t('item_code'),
                              },
                              {
                                  dataField: 'PL_CD',
                                  caption: this.$t('wh_id'),
                                  allowEditing: false,
                              },
                              {
                                  dataField: 'PL_NM',
                                  caption: this.$t('pl'),
                                  allowEditing: false
                              },
                              {
                                  dataField: 'BEGIN_AMT',
                                  caption: this.$t('begin_amt'),
                                  allowEditing: false,
                                  dataType: 'number',
                                  formatFloat: 2,
                                  summaryType:'sum',
                              },
                              {
                                  dataField: 'IN_AMT',
                                  caption: this.$t('in_amt'),
                                  allowEditing: false,
                                  dataType: 'number',
                                  formatFloat: 2,
                                  summaryType:'sum',
                              },
                              {
                                  dataField: 'OUT_AMT',
                                  caption: this.$t('out_amt'),
                                  dataType: 'number',
                                  formatFloat: 2,
                                  summaryType:'sum',
                              },
                              {
                                  dataField: 'END_AMT',
                                  caption: this.$t('end_amt'),
                                  allowEditing: false,
                                  dataType: 'number',
                                  formatFloat: 2,
                                  summaryType:'sum',
                              }
                          ]"
                          select_mode="Single"
                          :auto_load="false"
                          :max_height="limitHeightPopUp"
                          sel_procedure="AC_SEL_6090150_POPUP_GC"
                          :filter_paras="[
                              this.l_tac_stock_closing_pk, 
                          ]"
                          :update_paras="[
                          ]" />
                      </v-col>
                  </v-row>  
              </v-card>
          </v-dialog>
        </v-col>
      </v-row>
    <!-- Data Table -->
    <item-acc-group-dialog ref="groupItemDialog" @returnGrpItemInfo="mappingItem"></item-acc-group-dialog>
    <alert-dialog ref="alertDialog"></alert-dialog>
    <GwLoading :visible="showLoading" />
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
    ItemAccGroupDialog: () => import("@/components/dialog/ItemAccGroupDialog"),
    GwLoading: () => import("@/components/control/GwLoading"),
  },

  data: () => ({
    selectedCompany: "",
    companyList: [],
    lstBizPlace : "",
    bizPlaceList : [],
    dt_month :"",
    txtItemCode : "",
    txtItemName : "",
    txtItem_PK : "",
    wareHouseList: [],
    selectedWH: "",
    l_data : 0,
    mst_PK : null,
    showLoading: false,
    //pop up
    dlg_View_MAT : false,
    l_tac_stock_closing_pk : null,
    dlg_View_GC : false,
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
    headers() {
      const self = this;
      return [
        { dataField: "WH_ID", caption: this.$t("wh_id"), width:"100"},
        { dataField: "WH_NAME", caption: this.$t("wh_nm"), width:"130"},			              
        { dataField: "ITEM_CODE", caption: this.$t("item_cd") , width:"100"},		              
        { dataField: "ITEM_NAME", caption: this.$t("item_nm") , width:"150"},		              	                     
        { dataField: "UOM", caption: this.$t("uom"), fixed: true,
          cssClass: "cell-align-center",
          width:"80",
          
        },			                	                
        { dataField: "S_BEGIN_QTY", caption: this.$t("begin_qty"), width:"100", dataType: 'number',  formatFloat: 2, summaryType:'sum'},		                   
        { dataField: "S_BEGIN_AMT", caption: this.$t("begin_amt"), width:"100", dataType: 'number',  formatFloat: 2, summaryType:'sum'},		            
        { dataField: "BEGIN_MAT_AMT", caption: this.$t("begin_mat"), width:"100", dataType: 'number',  formatFloat: 2, summaryType:'sum'},	                
        { dataField: "BEGIN_GC_AMT", caption: this.$t("begin_gc"), width:"100", dataType: 'number',  formatFloat: 2, summaryType:'sum'},
        { dataField: "S_IN_QTY", caption: this.$t("in_qty"), width:"100", dataType: 'number',  formatFloat: 2, summaryType:'sum'},		                   
        { dataField: "S_IN_AMT", caption: this.$t("in_amt"), width:"100", dataType: 'number',  formatFloat: 2, summaryType:'sum'},		            
        { dataField: "IN_MAT_AMT", caption: this.$t("in_mat"), width:"100", dataType: 'number',  formatFloat: 2, summaryType:'sum'},	                
        { dataField: "IN_GC_AMT", caption: this.$t("in_gc"), width:"100", dataType: 'number',  formatFloat: 2, summaryType:'sum'},
        { dataField: "S_OUT_QTY", caption: this.$t("out_qty"), width:"100", dataType: 'number',  formatFloat: 2, summaryType:'sum'},		                   
        { dataField: "S_OUT_AMT", caption: this.$t("out_amt"), width:"100", dataType: 'number',  formatFloat: 2, summaryType:'sum'},		            
        { dataField: "OUT_MAT_AMT", caption: this.$t("out_mat"), width:"100", dataType: 'number',  formatFloat: 2, summaryType:'sum'},	                
        { dataField: "OUT_GC_AMT", caption: this.$t("out_gc"), width:"100", dataType: 'number',  formatFloat: 2, summaryType:'sum'},
        { dataField: "S_END_QTY", caption: this.$t("end_qty"), width:"100", dataType: 'number',  formatFloat: 2, summaryType:'sum'},		                   
        { dataField: "S_END_AMT", caption: this.$t("end_amt"), width:"100", dataType: 'number',  formatFloat: 2, summaryType:'sum'},		            
        { dataField: "END_MAT_AMT", caption: this.$t("end_mat"), width:"100", dataType: 'number',  formatFloat: 2, summaryType:'sum'},	                
        { dataField: "END_GC_AMT", caption: this.$t("end_gc"), width:"100", dataType: 'number',  formatFloat: 2, summaryType:'sum'},	   
                        
      ]
    },
  },
  watch: { 
  },
  methods: {
    async getCommonCode() {
      //biz place
      this.bizPlaceList = [];
       const dso_bizplace_list = {
                          type: 'list',
                          selpro: 'SYS_SEL_BIZ_PLACE_V2',
                          para: [this.user.TCO_COMPANY_PK,  this.user.PK]}
      this.bizPlaceList = await this._dsoCall(dso_bizplace_list, 'select', false)

      const dso_wh_list = {
            type: "list",
            selpro: "ACNT_SP_SEL_WH",
            para: [this.selectedCompany]
        };
        this.wareHouseList = await this._dsoCall(dso_wh_list, "select", false);

    },
    async onClickButton(obj)
    {
      switch(obj)
        { 
            case 'btnOnSearch':
               // this.$refs.gridData.reRender(); 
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
     /*---------------openItemDialog--------------------- */
      openGroupItemtDialog() {
          this.$refs.groupItemDialog.dialogIsShow = true;
      },
      /*----------------mapping/Clear Item---------------------*/
      mappingItem(item) {
          this.txtItem_PK = item.PK;
          this.txtItemName = item.ITEM_CODE + " - " + item.ITEM_NAME;
          this.txtItemCode = item.ITEM_CODE;
      },
      onClearItem() {
          this.txtItemCode = '';
          this.txtItemName = '';
          this.txtItem_PK = '';
      },
    onPopUp(e){
      console.log(e);
      if (e.column.dataField == "BEGIN_MAT_AMT" || e.column.dataField == "END_MAT_AMT" || e.column.dataField == "IN_MAT_AMT" || e.column.dataField == "OUT_MAT_AMT") 
      {
        this.dlg_View_MAT = true;
        this.l_tac_stock_closing_pk = e.data.PK;
        this.DXG_GridData_POP_MAT();
      } 
      if (e.column.dataField == "BEGIN_GC_AMT" || e.column.dataField == "END_GC_AMT" || e.column.dataField == "IN_GC_AMT" || e.column.dataField == "OUT_GC_AMT") 
      {
        this.dlg_View_GC = true;
        this.l_tac_stock_closing_pk = e.data.PK;
        this.DXG_GridData_POP_GC();
      } 

    },
    async DXG_GridData_POP_MAT (){
      setTimeout(() => {
        this.$refs.grid_Pop_Mat.loadData();
      }, 500); 
    },
    async DXG_GridData_POP_GC (){
      setTimeout(() => {
        this.$refs.grid_Pop_GC.loadData();
      }, 500); 
    },
    /* REPORT EXCEL*/
    async onReport() 
      {
        let p_param = [this.selectedCompany, this.lstBizPlace, this.dt_month, this.txtItem_PK, this.selectedWH];
        let report_path = "";
        let report_name = "";
        let excel = [];
        var BizPlace_info   = this.bizPlaceList.find(x => x.PK == this.lstBizPlace); 
        let l_company = BizPlace_info.TEXT;
        let l_address = BizPlace_info.ADDR_NM1;
        let l_month =  "Period : " + moment(this.dt_month).format("MM/YYYY");
        
        report_path = "report/60/90/rpt_6090150_Mat_GC_Stock.xlsx";
        report_name = "rpt_6090150_Mat_GC_Stock" +"_"+this.user.USER_ID+".xlsx"; 
            excel = [
                //sheet1
                {
                  sheet: 1,
                  insertRange: [
                      { range: "A1:V4", data: {COMPANY : l_company, ADDRESS: l_address, MONTH : l_month}},//header
                  ],
                  insertRows: [
                      {
                      startRow: 8,
                        proc: "AC_RPT_6090150",
                        params: [...p_param],
                        sumColumns: ["S_BEGIN_QTY", "S_BEGIN_AMT", "BEGIN_MAT_AMT", "BEGIN_GC_AMT", "S_IN_QTY", "S_IN_AMT", "IN_MAT_AMT", "IN_GC_AMT", "S_OUT_QTY", "S_OUT_AMT", "OUT_MAT_AMT", "OUT_GC_AMT", "S_END_QTY", "S_END_AMT", "END_MAT_AMT", "END_GC_AMT"],
                        total: [
                            { 
                                column: null, 
                                isDisplay: true, 
                                type: "SUM", 
                                text: "Total: ", 
                                isMerge: true, 
                                isGrandTotal: true, 
                                font: { size: 13, bold: true }, 
                                merge:{ from: 1, to: 4 }, 
                                fill: { type: 'pattern', pattern:'solid', fgColor:{ argb:'b5fcb5' }, bgColor:{ argb:'b5fcb5' }}
                            }
                        ],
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
