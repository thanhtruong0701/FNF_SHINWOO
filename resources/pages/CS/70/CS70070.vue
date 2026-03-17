<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">
    <v-row no-gutters>   
      <v-col md="12">
        <v-card class="pa-2 py-0 rounded" outlined tile>  
          <v-row class="pt-1" align="center" justify="space-between"> 
            <v-col md="3" class="pt-2">  
              <BaseCardLabel :title="$t('today')">
                <template v-slot:append>
                  <BaseDatePicker v-model="dashboard.TODAY" default>
                  </BaseDatePicker>
                </template>
              </BaseCardLabel>
            </v-col>
            <v-col md="3" class="pt-2">
              <BaseCardLabel
                :title="$t('moving_request')"
                :value="dashboard.L_MOVE_REQ"
              />
            </v-col>
            <v-col md="3" class="pt-2">
              <BaseCardLabel
                :title="$t('moving_process')"
                :value="dashboard.L_MOVE_PROCESS"
              />
            </v-col>
            <v-col md="3" class="pt-2">
              <BaseCardLabel
                :title="$t('moving_completion')"
                :value="dashboard.L_MOVE_COMPLET"
              />
            </v-col>
          </v-row>  
        </v-card>
      
        <v-card class="pa-2 py-0 rounded" outlined tile>  
          <v-row class="pt-1" align="center" justify="space-between"> 
              <v-col md="4" class="pt-3">
                <BaseSelect
                  :label="$t('company')"
                  v-model="fCompanyPK"
                  :lstData="lstCompany"
                  item-text="TEXT"
                  item-value="PK"
                />
              </v-col>
              <v-col md="2" class="pt-3">
                <BaseSelect
                  :label="$t('biz_center')"
                  v-model="fBizCenterPK"
                  :lstData="lstBiz"
                  item-text="TEXT"
                  item-value="PK"
                />
              </v-col>
              <v-col md="1" class="pt-3"  align="center" >
              <i style="color:red; ">{{$t('rows')}} : {{this.itemsCount}}  </i>
              </v-col>
              <v-col md="4" class="pt-3" align="right" justify="space-between">  
                <v-row justify="end" class="mr-1">
                  <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="masterSearch"/>
                  <BaseButton icon_type="add_new" :btn_text="$t('btn_add')" :disabled="isProcessing" v-show="false"  @onclick="masterAddNew"/>
                  <BaseButton icon_type="update" :btn_text="$t('update')" :disabled="isProcessing" @onclick="masterUpdate"/>
                  <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="isProcessing" v-show="false"   @onclick="masterDelete"/>
                  <BaseButton icon_type="print" :btn_text="$t('print')" :disabled="isProcessing"  @onclick="masterPrint"  />
                </v-row>                                         
              </v-col>  
              <v-col md="1" class="pt-0" align="right" justify="space-between">  
                <BaseSelect
                  :label="$t('list_report')"
                  v-model="fReports"
                  :lstData="lstReportList"
                  item-text="NAME"
                  item-value="CODE"           
                />                                     
              </v-col>               
          </v-row>

          <v-row class="pt-0" align="center" justify="space-between"> 
            <v-col md="2" class="pt-0">
              <BaseInput v-model="fSLIP_NO" :label="$t('slip_no')" @keyPressEnter="masterSearch" />
            </v-col>         
            <v-col md="2" class="pt-0">
              <BaseDatePicker
                :label="$t('slip_date_from')"
                v-model="fSLIP_DATE_FROM"  
								default              
              />
            </v-col>
            <v-col md="2" class="pt-0">
              <BaseDatePicker
                :label="$t('slip_date_to')"
                v-model="fSLIP_DATE_TO"  
								default              
              />
            </v-col>
            <v-col md="2" class="pt-0">
              <BaseDatePicker
                :label="$t('mov_plan_date_from')"
                v-model="fMOV_DATE_FROM"                
              />
            </v-col>
            <v-col md="2" class="pt-0">
              <BaseDatePicker
                :label="$t('mov_plan_date_to')"
                v-model="fMOV_DATE_TO"                
              />
            </v-col>
            <v-col md="2" class="pt-0">
             
            </v-col>               
            
          </v-row>  
          <v-row class="pt-0" align="center" justify="space-between">
            <v-col md="2" class="pt-0">  
              <BaseInput v-model="fCONSIGNOR" :label="$t('consignor')" @keyPressEnter="masterSearch" />
            </v-col>  
            
            <v-col md="2" class="pt-0">
              <BaseSelect
                :label="$t('from_storage_type')"
                v-model="fFromStorageType"
                :lstData="lstStorageType"
                item-text="NAME"
                item-value="CODE"
                :text_all="$t('all')"
              />
            </v-col>        
            <v-col md="2" class="pt-0">
              <BaseSelect
                :label="$t('to_storage_type')"
                v-model="fToStorageType"
                :lstData="lstStorageType"
                item-text="NAME"
                item-value="CODE"
                :text_all="$t('all')"
              />
            </v-col>    

            <v-col md="2" class="pt-0">
              <BaseSelect
                :label="$t('approve_yn')"
                v-model="fApproveYN"
                :lstData="lstApproveYN"
                item-text="NAME"
                item-value="CODE"
                :text_all="$t('all')"
              />
            </v-col>  
            <v-col md="2" class="pt-0">
              <BaseSelect
                :label="$t('moving_status')"
                v-model="fMoveStatus"
                :lstData="lstMoveStatus"
                item-text="NAME"
                item-value="CODE"
                :text_all="$t('all')"
              />
            </v-col>                                
          
            <v-col md="2" class="pt-0">
             
            </v-col>                   
          </v-row>
        </v-card>  
      
        <v-row class="pt-1" align="center" justify="space-between">
          <v-col md="12" class="pt-0"> 
            <DataGridView
              ref="grdMaster"
              :header="[
                {
                  dataField: 'CONSIGNOR',
                  caption: $t('consignor'),
                  allowEditing: false,
                },   
                {
                  dataField: 'SLIP_NO',
                  caption: $t('slip_no'),
                  allowEditing: false
                },
                {
                  dataField: 'SLIP_DATE',
                  caption: $t('slip_date'),
                  allowEditing: false,
                  dataType: 'date'
                },                                            
                {
                  dataField: 'SLIP_STATUS',
                  caption: $t('slip_status'),
                  allowEditing: false,
                  visible: false,
                  lookup: {
                    dataSource: lstSlipStatus,
                    displayExpr: 'NAME',
                    valueExpr: 'CODE',
                  },
                },
                {
                  dataField: 'MOV_PLAN_DATE',
                  caption: $t('mov_plan_date'),
                  allowEditing: false,
                  dataType: 'date'
                },  
                {
                  dataField: 'MOVING_STATUS',
                  caption: $t('moving_status'),
                  allowEditing: false,
                },
                {
                  dataField: 'FR_STORAGE_TYPE',
                  caption: $t('from_storage_type'),
                  allowEditing: false,
                  lookup: {
                    dataSource: lstStorageType,
                    displayExpr: 'NAME',
                    valueExpr: 'CODE',
                  },
                },
                {
                  dataField: 'TO_STORAGE_TYPE',
                  caption: $t('to_storage_type'),
                  allowEditing: false,
                  lookup: {
                    dataSource: lstStorageType,
                    displayExpr: 'NAME',
                    valueExpr: 'CODE',
                  },
                },   
                {
                  dataField: 'APPROVE_YN',
                  caption: $t('approve_yn'),
                  allowEditing: false,
                  lookup: {
                    dataSource: lstApproveYN,
                    displayExpr: 'NAME',
                    valueExpr: 'CODE',
                  },
                },
                {
                  dataField: 'APPROVE_BY',
                  caption: $t('approve_by'),
                  allowEditing: false,                  
                }, 
                {
                  dataField: 'APPROVE_DT',
                  caption: $t('approve_dt'),
                  allowEditing: false,
                  dataType: 'date'
                },  
                {
                  dataField: 'ROWS_COUNT',
                  caption: $t('rows_count'),
                  allowEditing: false,
                  formatFloat: f_num2,
                },                         
                {
                  dataField: 'QTY',
                  caption: $t('qty'),
                  allowEditing: false,
                  formatFloat: f_num2,
                },
                {
                  dataField: 'TOTAL_WEIGHT',
                  caption: $t('total_weight'),
                  allowEditing: false,
                  formatFloat: f_num3,
                },
                {
                  dataField: 'DESCRIPTION',
                  caption: $t('remark'),
                  allowEditing: false,
                },  
                {
                  dataField: 'PK',
                  caption: $t('pk'),
                  visible: false,
                },
              ]"
              sel_procedure="CW_SEL_CS70070_2_NOCACHE"
              upd_procedure="CW_UPD_CS70070_2"
              :filter_paras="[
                fCompanyPK,
                fBizCenterPK,                
                fSLIP_NO,
                fSLIP_DATE_FROM,
                fSLIP_DATE_TO,                
                fCONSIGNOR,   
                fFromStorageType,
                fToStorageType,
                fMOV_DATE_FROM,
                fMOV_DATE_TO,
                fApproveYN,
                fMoveStatus                    
              ]"
              :update_paras="[ 
                      'PK'                       
                      ]"
              :max_height="limitHeight"
              @is_process="isProcessing = $event"
              @setDataSource="onAfterLoadGrid(1)"
              @cellDblClickData="masterCellDblClickData"
            />
          </v-col>
        </v-row>

      <AlertDialog ref="alertDialog" />
      <ConfirmDialog
        ref="confirmDialog"
        :dialogInfo="[$t('do_you_want_delete')]"
        @onConfirm="onDelete()"
      />
          
      <form-entry ref="refFormEntry"  @callBackData="callBackData"/>
      </v-col>
    </v-row>   
    
  </v-container> 
</template>
<script>
import AlertDialog from "@/components/dialog/AlertDialog";
import ConfirmDialog from "@/components/dialog/ConfirmDialog";
import FormEntry from "@/pages/CS/70/CS70070_POP01";

export default {
  layout: "default",
  middleware: "user",
  components: {
    AlertDialog,
    ConfirmDialog,
    FormEntry
  },
  data: () => ({
    dashboard: {
      TODAY: null,
      L_MOVE_REQ: null,
      L_MOVE_PROCESS: null,
      L_MOVE_COMPLET: null,
    },

    lstCompany: [],
    lstBiz: [],
    lstApproveYN: [{CODE: "Y", NAME: "YES"}, {CODE: "N", NAME: "NO"}],
    lstMoveStatus: [],
    lstSlipStatus: [],

    lstStorageType: [],
    lstSlipType: [],

    fCompanyPK: null,
    fBizCenterPK: null,
    fSLIP_DATE_FROM: null,
    fSLIP_DATE_TO: null,
    fMOV_DATE_FROM: null,
    fMOV_DATE_TO: null,
    fSLIP_NO: null,
    fCONSIGNOR: null,
    fFROM_LOCATION: null,
    fTO_LOCATION: null,
    fRO_NO_DETAIL: null,
    fITEM: null,
    fREMARK: null,
    fApproveYN: null,
    fMoveStatus: null,
    fFromStorageType: null,
    fToStorageType: null,

    lstBiz2: [],

    isNoAllowEdit: false,
    stockStorageName: null,
    stockLocID: null,

    locatoinStorageName: null,
    locatoinLocID: null,

    itemsCount: 0,
    old_mdata: {},

    f_num1: 0,
    f_num3: 0,
    f_num2: 0,

    fReports: "",
    lstReportList: []
  }),

  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    limitHeight() {
      return this.windowHeight * 0.6;
    },
    cwCommonParam() {
      return {...this.$store.getters["auth/cwCommonParam"]}
    }
  },
  mounted() {
    
  },

   created() {
    this.dashboardLoad();
    this.loadCommentCode();
    this.f_num1 = this.cwCommonParam.CW_F_NUM1;
    this.f_num2 = this.cwCommonParam.CW_F_NUM2;
    this.f_num3 = this.cwCommonParam.CW_F_NUM3;
    this.getReportList();
  },

  watch: {
    fCompanyPK(val) {
      this.loadBizCenterSearch();
    },
    "dashboard.TODAY"(val){
      this.dashboardLoad();
    }
  },

  methods: {

    async getReportList() {
      const dso = {
        type: "list",
        selpro: "CW_GET_REPORT_LIST_01",
        para: ["LGCM0050", "CS70070"] //type array[]
      };
      this.lstReportList = await this._dsoCall(dso, "select", false);      
      if (this.lstReportList.length > 0) {
        this.fReports = this.lstReportList[0].CODE;
      }
    },

    callBackData(obj) {        
        if (obj == 1)
        {
          this.masterSearch();         
        }       
    },

    onAfterLoadGrid(id) {
      this.itemsCount = this.$refs.grdMaster.getDataSource().length;
    },
    async dashboardLoad() {
      const dso = {
        type: "control",
        selpro: "CW_SEL_CS70070_1",

        para: [this.dashboard.TODAY],
        elname: [
          "_rowstatus",
          "L_MOVE_REQ",
          "L_MOVE_PROCESS",
          "L_MOVE_COMPLET",
        ],
        data: this.dashboard,
      };
      //"update"
      let row = await this._dsoCall(dso, "select", false);
      if (row) {
        this.dashboard.L_MOVE_REQ = row.L_MOVE_REQ;
        this.dashboard.L_MOVE_PROCESS = row.L_MOVE_PROCESS;
        this.dashboard.L_MOVE_COMPLET = row.L_MOVE_COMPLET;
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
      this.$refs.refFormEntry.lstCompany = [...this.lstCompany];
      let lstCommoncode = await this._getCommonCode2(
        ["CS0004", "CS0001", "LGIN0220", "CS0021"],
        this.user.TCO_COMPANY_PK
      );
      this.lstSlipStatus = lstCommoncode[0];
      this.lstMoveStatus = lstCommoncode[1];
      this.lstStorageType = lstCommoncode[2];
      this.lstSlipType = lstCommoncode[3];

      this.$refs.refFormEntry.lstApproveYN = [...lstCommoncode[0]];
      this.$refs.refFormEntry.lstMoveStatus = [...lstCommoncode[1]];
      this.$refs.refFormEntry.lstStorageType = [...lstCommoncode[2]];
      this.$refs.refFormEntry.lstSlipType = [...lstCommoncode[3]];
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

    masterPrint() {
       let selectRows = this.$refs.grdMaster.getSelectRowsData().length;
           if (selectRows == 0)
           {
             this.showNotification("danger", this.$t("pls_choose_one_detail_first"), "");
             return;
           }                      
           this.onReport(this.$refs.grdMaster.getSelectRowsData()[0].PK, this.$refs.grdMaster.getSelectRowsData()[0].TCO_BUSPLACE_PK);      
    },

    masterAddNew() {
      this.$refs.refFormEntry.dialogIsShow = true;
    },
    masterCellDblClickData()
    {
      this.masterUpdate();
    },
    masterUpdate() {
      if (this.$refs.grdMaster.getSelectRowsData().length > 0) {
        let row = this.$refs.grdMaster.getSelectRowsData()[0];
        this.$refs.refFormEntry.modelMaster.PK = row.PK;
        this.$refs.refFormEntry.dialogIsShow = true;
      }
    },
    masterSearch() {
      this.$refs.grdMaster.loadData();
      this.dashboardLoad();
    },



    masterDelete() {
      if (this.$refs.grdMaster.getSelectRowsData().length == 0)
           {
             this.showNotification("danger", this.$t("pls_choose_one_detail_first"), "");
             return;
           }       
      this.$refs.confirmDialog.dialogIsShow = true;
    },
    onDelete() {
      this.$refs.grdMaster.deleteRows2();
    },

      // async onReport(PK, TAC_ABPL_PK) {
      //   let p_param = [PK];
      //   let report_no = "01";
      //   let report_path = "";
      //   let report_name = "";      
      //   let excel = [];


      //   switch(report_no) { 
      //     case "01": {
      //       report_path = "report/CS/70/rpt_CS70070_01.xlsx"; 
      //       report_name = "rpt_CS70070_01.xlsx"; 


      //       excel = [
      //         //sheet1
      //         {
      //           sheet: 1,               
      //           insertRange: [
      //             { range: "A1:P3", proc: "CW_RPT_BUSPLACE_INFO", params: [TAC_ABPL_PK]  },//header
      //             { range: "A5:P17", proc: "CW_RPT_CS70070_01_1_NOCACHE", params: [...p_param]  },//master
      //           ],
      //           insertRows: [
      //             {                      
      //               startRow: 15, proc: "CW_RPT_CS70070_01_2_NOCACHE", params: [...p_param], stringColumns: [ "ITEM_CODE","ITEM_NAME"],
      //             }
      //           ],
      //         },
      //       ];

      //       break;
      //     }

      //     default: report_path=""; break;
      //   }

      //   if(!report_path) {
      //     this.showNotification(
      //         "danger",
      //         this.$t("please_select_report"),
      //         "",
      //         4000
      //       );
      //     return;
      //   }

      //   const res = await this.$axios.$get('/dso/makereport', { responseType: "blob", params:{ template:  report_path ,excel: JSON.stringify(excel)  } }  );
      //   if(res){
      //     this._ExcelSaveAs(res, report_name);         
      //   } else {
          
      //     this.showNotification(
      //       "danger",
      //       this.$t("fail_to_export_report"),
      //       "",
      //       4000
      //     );
      //   }

      // },
      async onReport(PK, TAC_ABPL_PK) {
        let p_param = [PK];
        let report_no = this.fReports ;
        let report_path = "";
        let report_name = "";      
        let excel = [];
        console.log(PK);

        switch(report_no) { 
          case "01": {
            report_path = "report/CS/70/rpt_CS70070_01.xlsx"; 
            report_name = "rpt_CS70070_02_" + this.user.USER_ID+ ".pdf"; 

            excel = [
            //sheet1
            {
              sheet: 1,
              insertRange: [
                {
                  range: "A1:O3",
                  proc: "CW_RPT_BUSPLACE_INFO",
                  params: [TAC_ABPL_PK],
                }, //header
                 {
                   range: "A4:AC30",
                   proc: "CW_RPT_CS70070_01_2",
                   params: [...p_param],
                  }, //master
                 {
                   range: "Y2:Y2",
                   proc: "CW_RPT_CS70070_01_2",
                   params: [...p_param],
                  }, //master
              ],
                insertRows: [
                  {
                    startRow: 22,
                    proc: "CW_RPT_CS7000_02_2_NOCACHE",
                    params: [...p_param],
                    stringColumns: ["ITEM_CODE", "ITEM_NAME"],
                    subStyle: { font: { bold: true, size: 16  } },
                  },
                ],
            },
          ];

            break;
          }
          case "02": {
            report_path = "report/CS/70/rpt_CS70070_02.xlsx"; 
            report_name = "rpt_CS70070_02_" + this.user.USER_ID+ ".pdf"; 

            excel = [
            //sheet1
            {
              sheet: 1,
              insertRange: [
                {
                  range: "A1:O3",
                  proc: "CW_RPT_BUSPLACE_INFO",
                  params: [TAC_ABPL_PK],
                }, //header
                 {
                   range: "A4:AC30",
                   proc: "CW_RPT_CS70070_01_2",
                   params: [...p_param],
                  }, //master
                 {
                   range: "Y2:Y2",
                   proc: "CW_RPT_CS70070_01_2",
                   params: [...p_param],
                  }, //master
              ],
                insertRows: [
                  {
                    startRow: 22,
                    proc: "CW_RPT_CS7000_02_2_NOCACHE",
                    params: [...p_param],
                    stringColumns: ["ITEM_CODE", "ITEM_NAME"],
                    subStyle: { font: { bold: true, size: 16  } },
                  },
                ],
            },
          ];

            break;
          }

          default: report_path=""; break;
        }

        if(!report_path) {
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
         params: { template: report_path, excel: JSON.stringify(excel), convert: "pdf" },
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

  },
};
</script>
