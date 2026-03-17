<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">
        <v-row no-gutters class=" pl-2 pt-2"> 
          <v-col cols="12">
            <v-card>
              <v-container fluid class="pt-0">
                  <v-row dense>
                      <v-col cols="3">
                        <BaseSelect outlined :label="$t('biz_place')" v-model="lstBizPlace" :lstData="bizPlaceList" item-text="TEXT" item-value="PK" />
                      </v-col>
                      <v-col cols="1" class="pl-2">
                        <BaseDatePicker outlined v-model="from_month" :label="$t('from_month')" month start></BaseDatePicker>
                      </v-col>
                      <v-col cols="1" class="pl-2">
                        <BaseDatePicker outlined v-model="to_month" :label="$t('to_month')" month default></BaseDatePicker>
                      </v-col>
                      <v-col cols="2">
                        <BaseSelect outlined :label="$t('biz_center')" v-model="lstBizCenter" :lstData="bizCenterList" item-text="NAME" item-value="PK" />
                      </v-col>
                       <v-col cols="5">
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
                    :header="[
                      {
                        dataField: 'GRP_NM',
                        caption: this.$t('group_name'),
                        allowEditing: false,
                        allowMerge: true
                      },
                      {
                        dataField: 'OUTLET',
                        caption: this.$t('outlet'),
                        allowEditing: false,
                        allowMerge: true
                      },
                      {
                        dataField: 'ITEM_CODE',
                        caption: this.$t('item_code'),
                        allowEditing: false
                      },
                      {
                        dataField: 'ITEM_NAME',
                        caption: this.$t('item_name'),
                        allowEditing: false,
                        dataType: 'date',
                        format: this.curLang.DATE_FORMAT,
                      },
                      {
                        dataField: 'UNIT',
                        caption: this.$t('unit'),
                        allowEditing: false
                      },
                      {
                        dataField: 'CCY',
                        caption: this.$t('ccy'),
                        allowEditing: false
                      },
                      {
                        dataField: 'QTY',
                        caption: this.$t('qty'),
                        allowEditing: false,
                        dataType: 'number',
                        formatFloat: 2,
                      },
                      {
                        dataField: 'AMT_BK',
                        caption: this.$t('sale_amt'),
                        allowEditing: false,
                        dataType: 'number',
                        formatFloat: 2,
                      },
                      {
                        dataField: 'COST_AMT_BK',
                        caption: this.$t('cost_amt'),
                        allowEditing: false,
                        dataType: 'number',
                        formatFloat: 2,
                      },
                      {
                        dataField: 'PROFIT_LOSS_BK', 
                        caption: this.$t('profit_loss'),
                        allowEditing: false,
                        dataType: 'number',
                        formatFloat: 2,
                      },
                      {
                        dataField: 'PROFIT_RATE', 
                        caption: this.$t('profit_loss_rate'),
                        allowEditing: false,
                        dataType: 'number',
                        formatFloat: 2,
                      },
                      {
                        dataField: 'ORDER_TYPE', 
                        caption: this.$t('order_type'),
                        allowEditing: false
                      }
                    ]"
                    select_mode="Single"
                    :auto_load="true"
                    :max_height="this.windowHeight - 220"
                    sel_procedure="AC_SEL_6090010"
                    upd_procedure=""
                    :filter_paras="[
                        this.lstBizPlace,
                        this.lstBizCenter,
                        this.from_month,
                        this.to_month,
                    ]"
                    :update_paras="[
                    ]"
                    @onRowPrepared="onRowPrepared"
                    @onSelectionChanged ="selectionGrid" 
                  />
              </v-col>
          </v-row> 
        </v-col>
      </v-row>
    <!-- Data Table -->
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
    AccountSlipDialog: () => import("@/components/dialog/AccountSlipDialog"),
  },

  data: () => ({
    //selectedCompany: "",
    //companyList: [],
    lstBizPlace : "",
    bizPlaceList : [],
    from_month :"",
    to_month : "",
    bizCenterList : [],
    lstBizCenter : "",

    l_data : 0,
    mst_PK : null,

  }),
  async created() {
    //this.selectedCompany = this.user.TCO_COMPANY_PK;
    //this.getCompanyList();
    this.getCommonCode();
  },
  computed: {
    user() {
      return this.$store.getters["auth/user"];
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
                          para: [this.user.TCO_COMPANY_PK,  this.user.PK]
                            }
      this.bizPlaceList = await this._dsoCall(dso_bizplace_list, 'select', false)

      // biz center
      const dso_bizcenter_list = {
        type: 'list',
        selpro: 'AC_SEL_BIZ_BY_COMPANY',
        para: [this.user.TCO_COMPANY_PK]
      }
      this.bizCenterList = await this._dsoCall(dso_bizcenter_list, 'select', false);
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
        console.log(this.selectedRowsData);
    },
    onRowPrepared(e) {
        if (e.rowType == "data") {
            if ( e.data.OUTLET != null && e.data.ITEM_NAME == null &&  e.data.GRP_NM != null )
            {
                  e.rowElement.style.backgroundColor = "#A2D2FF";
            }
            if ( e.data.OUTLET == null && e.data.ITEM_NAME == null &&  e.data.GRP_NM != null )
            {
                  e.rowElement.style.backgroundColor = "#A06EEB";
            }
            if ( e.data.OUTLET == null && e.data.ITEM_NAME == null &&  e.data.GRP_NM == null )
            {
                  e.rowElement.style.backgroundColor = "#FF865E";
            }

        }
    },
    /* REPORT EXCEL*/
    async onReport() 
      {
        let p_param = [this.lstBizPlace, this.lstBizCenter, this.from_month, this.to_month];
        let report_path = "";
        let report_name = "";
        let excel = [];
        var BizPlace_info   = this.bizPlaceList.find(x => x.PK == this.lstBizPlace); 
        let l_company = BizPlace_info.TEXT;
        let l_date =  "Month : " + moment(this.from_month).format("MM/YYYY") + " ~ " + moment(this.to_month).format("MM/YYYY");
        
          report_path = "report/60/90/rpt_6090010_Sale_Month_Revenue.xlsx";
          report_name = "rpt_6090010_Sale_Month_Revenue" +"_"+this.user.USER_ID+".xlsx"; 

            excel = [
                //sheet1
                {
                  sheet: 1,
                  insertRange: [
                      { range: "A1:V4", data: {COMPANY : l_company, DATE: l_date}},//header
                  ],
                  insertRows: [
                      {
                      startRow: 8,
                        proc: "AC_RPT_6090010",
                        params: [...p_param],
                        stringColumns: ["GRP_NM", "ITEM_NAME"],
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
    // async getCompanyList() {
    //   const dso = {
    //     type: "list",
    //     selpro: "SYS_SEL_LIST_COMPANY",
    //     para: [this.user.PK]
    //   };
    //   const result = await this._dsoCall(dso, "select", false);
    //   if (result) {
    //     this.companyList = result;
    //   } else {
    //     this.companyList = [];
    //   }
    // }
  }
};
</script>
