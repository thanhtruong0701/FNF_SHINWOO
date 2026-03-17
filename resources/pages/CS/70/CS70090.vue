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
                :title="$t('exchange_request')"
                :value="dashboard.L_MOVE_REQ"
              />
            </v-col>
            <v-col md="3" class="pt-2">
              <BaseCardLabel
                :title="$t('exchange_process')"
                :value="dashboard.L_MOVE_PROCESS"
              />
            </v-col>
            <v-col md="3" class="pt-2">
              <BaseCardLabel
                :title="$t('exchange_completion')"
                :value="dashboard.L_MOVE_COMPLET"
              />
            </v-col>
          </v-row>  
        </v-card>
      
        <v-card class="pa-2 py-0 rounded" outlined tile>  
          <v-row class="pt-1" align="center" justify="space-between"> 
              <v-col md="4" class="pt-2">
                <BaseSelect
                  :label="$t('company')"
                  v-model="fCompanyPK"
                  :lstData="lstCompany"
                  item-text="TEXT"
                  item-value="PK"
                />
              </v-col>
              <v-col md="2" class="pt-2">
                <BaseSelect
                  :label="$t('biz_center')"
                  v-model="fBizCenterPK"
                  :lstData="lstBiz"
                  item-text="TEXT"
                  item-value="PK"
                />
              </v-col>
              <v-col md="2" class="pt-2"  align="center" >
              <i style="color:red; ">{{$t('rows')}} : {{this.itemsCount}}  </i>
              </v-col>
              <v-col md="4" class="pt-2" align="right" justify="space-between">  
                <v-row justify="end" class="mr-1">
                  <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="masterSearch"/>
                  <BaseButton icon_type="add_new" :btn_text="$t('btn_add')" :disabled="isProcessing" v-show="false" @onclick="masterAddNew"/>
                  <BaseButton icon_type="update" :btn_text="$t('update')" :disabled="isProcessing" @onclick="masterUpdate"/>
                  <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="isProcessing" v-show="false"  @onclick="masterDelete"/>
                  <BaseButton icon_type="print" :btn_text="$t('print')" :disabled="isProcessing"  @onclick="masterPrint"  />
                </v-row>                                         
              </v-col>                
          </v-row>

          <v-row class="pt-0" align="center" justify="space-between"> 
            <v-col md="2" class="pt-0">
              <BaseInput v-model="fSLIP_NO" :label="$t('slip_no')" />
            </v-col>         
            <v-col md="2" class="pt-0">
              <BaseDatePicker
                :label="$t('exchange_date_from')"
                v-model="fSLIP_DATE_FROM"                
              />
            </v-col>
            <v-col md="2" class="pt-0">
              <BaseDatePicker
                :label="$t('exchange_date_to')"
                v-model="fSLIP_DATE_TO"                
              />
            </v-col>
          <v-col md="2" class="pt-0">
              <BaseDatePicker
                :label="$t('complete_date_from')"
                v-model="fFINISH_DATE_FROM"                
              />
            </v-col>  
          <v-col md="2" class="pt-0">
              <BaseDatePicker
                :label="$t('complete_date_to')"
                v-model="fFINISH_DATE_TO"                
              />
            </v-col>  
          <v-col md="1" class="pt-0">
              <BaseSelect
                :label="$t('exchange_status')"
                v-model="fMoveStatus"
                :lstData="lstMoveStatus"
                item-text="NAME"
                item-value="CODE"
                :text_all="$t('all')"
              />
            </v-col>  
          <v-col md="1" class="pt-0">
              <BaseSelect
                :label="$t('storage_type')"
                v-model="fStorageType"
                :lstData="lstStorageType"
                item-text="NAME"
                item-value="CODE"
                :text_all="$t('all')"
              />
            </v-col>            
            
          </v-row>  
          <v-row class="pt-0" align="center" justify="space-between">
            <v-col md="2" class="pt-0">  
              <BaseInput v-model="fCONSIGNOR" :label="$t('consignor')" @keyPressEnter="masterSearch"  />
            </v-col>                      
            <v-col md="2" class="pt-0">
              <BaseInput v-model="fRO_NO_DETAIL" :label="$t('ro_no')" @keyPressEnter="masterSearch" />
            </v-col>
            <v-col md="2" class="pt-0">
              <BaseInput v-model="fITEM" :label="$t('item')" @keyPressEnter="masterSearch" />
            </v-col>
            <v-col md="2" class="pt-0">
              <BaseInput v-model="fFROM_LOCATION" :label="$t('location')" @keyPressEnter="masterSearch" />
            </v-col> 
            <v-col md="2" class="pt-0">
              <BaseInput v-model="fFROM_LOT_NO" :label="$t('from_lot_no')" @keyPressEnter="masterSearch" />
            </v-col>  
            <v-col md="2" class="pt-0">
              <BaseInput v-model="fTO_LOT_NO" :label="$t('to_lot_no')" @keyPressEnter="masterSearch" />
            </v-col>                         
          </v-row>
          <v-row class="pt-0" align="center" justify="space-between">                                               
            <v-col md="2" class="pt-0">
              <BaseDatePicker
                :label="$t('from_exp_dt')"
                v-model="fFROM_EXP_DATE"                
              />
            </v-col>
            <v-col md="2" class="pt-0">
              <BaseDatePicker
                :label="$t('to_exp_dt')"
                v-model="fTO_EXP_DATE"                
              />
            </v-col>   
            <v-col md="8" class="pt-0">              
            </v-col>              
          </v-row>
        </v-card>  
      
        <v-row class="pt-1" align="center" justify="space-between">
          <v-col md="12" class="pt-0"> 
            <DataGridView
              ref="grdMaster"
              :header="[
                
                {
                  dataField: 'SEQ',
                  caption: $t('seq'),
                  allowEditing: false
                },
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
                  caption: $t('exchange_date'),
                  allowEditing: false,
                  dataType: 'date'
                },  
                {
                  dataField: 'RESULT_COMPLETE_DATE',
                  caption: $t('complete_date'),
                  allowEditing: false,
                  dataType: 'date'
                },                                        
                {
                  dataField: 'SLIP_STATUS',
                  caption: $t('slip_status'),
                  allowEditing: false,
                  lookup: {
                    dataSource: lstStatus,
                    displayExpr: 'NAME',
                    valueExpr: 'CODE',
                  },
                },
                
                {
                  dataField: 'EXCHANGE_STATUS',
                  caption: $t('exchange_status'),
                  allowEditing: false,
                },
                {
                  dataField: 'STORAGE_TYPE',
                  caption: $t('storage_type'),
                  allowEditing: false,
                  lookup: {
                    dataSource: lstStorageType,
                    displayExpr: 'NAME',
                    valueExpr: 'CODE',
                  },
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
              sel_procedure="CW_SEL_CS70090_2_NOCACHE"
              upd_procedure="CW_UPD_CS70090_2"
              :filter_paras="[
                fCompanyPK,
                fBizCenterPK,                
                fSLIP_NO,
                fSLIP_DATE_FROM,
                fSLIP_DATE_TO,
                fFINISH_DATE_FROM,                
                fFINISH_DATE_TO,
                fMoveStatus,
                fStorageType,
                fCONSIGNOR,                
                fTO_LOCATION,
                fRO_NO_DETAIL,
                fITEM,
                fFROM_LOT_NO,
                fTO_LOT_NO,
                fFROM_EXP_DATE,
                fTO_EXP_DATE                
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
import FormEntry from "@/pages/CS/70/CS70090_POP01";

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
    lstStatus: [],
    lstMoveStatus: [],

    lstStorageType: [],
    lstSlipType: [],

    fCompanyPK: null,
    fBizCenterPK: null,
    fSLIP_DATE_FROM: null,
    fSLIP_DATE_TO: null,
    fSLIP_NO: null,
    fCONSIGNOR: null,
    fFROM_LOCATION: null,
    fTO_LOCATION: null,
    fRO_NO_DETAIL: null,
    fITEM: null,
    fFROM_LOT_NO: null,
    fTO_LOT_NO: null,
    fFROM_EXP_DATE: null,
    fTO_EXP_DATE: null,
    fREMARK: null,
    fStatus: null,
    fMoveStatus: null,
    fStorageType: null,
    fFINISH_DATE_FROM: null,
    fFINISH_DATE_TO: null,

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
    this.dashboardLoad();
    this.loadCommentCode();
    this.f_num1 = this.cwCommonParam.CW_F_NUM1;
    this.f_num2 = this.cwCommonParam.CW_F_NUM2;
    this.f_num3 = this.cwCommonParam.CW_F_NUM3;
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
        selpro: "CW_SEL_CS70090_1",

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
      this.lstStatus = lstCommoncode[0];
      this.lstMoveStatus = lstCommoncode[1];
      this.lstStorageType = lstCommoncode[2];
      this.lstSlipType = lstCommoncode[3];

      this.$refs.refFormEntry.lstStatus = [...lstCommoncode[0]];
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

      async onReport(PK, TAC_ABPL_PK) {
        let p_param = [PK];
        let report_no = "01";
        let report_path = "";
        let report_name = "";      
        let excel = [];


        switch(report_no) { 
          case "01": {
            report_path = "report/CS/70/rpt_CS70090_01.xlsx"; 
            report_name = "rpt_CS70090_01.xlsx"; 


            excel = [
              //sheet1
              {
                sheet: 1,               
                insertRange: [
                  { range: "A1:P3", proc: "CW_RPT_BUSPLACE_INFO", params: [TAC_ABPL_PK]  },//header
                  { range: "A5:P17", proc: "CW_RPT_CS70090_01_1_NOCACHE", params: [...p_param]  },//master
                ],
                insertRows: [
                  {                      
                    startRow: 15, proc: "CW_RPT_CS70090_01_2_NOCACHE", params: [...p_param], stringColumns: [ "ITEM_CODE","ITEM_NAME"],
                  }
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

        const res = await this.$axios.$get('/dso/makereport', { responseType: "blob", params:{ template:  report_path ,excel: JSON.stringify(excel)  } }  );
        if(res){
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
