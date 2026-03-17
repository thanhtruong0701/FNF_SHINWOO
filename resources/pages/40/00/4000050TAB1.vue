<template>
<v-container fluid v-resize="onResize">
  <v-row dense>
    <v-col md="8">
      <BaseInput :label="$t('process')" v-model="modelSearchMaster.PROCESS"/>
    </v-col>
    <v-col md="4" class="d-flex justify-end">
      <BaseButton icon_type="search" @onclick="onClick('searchMaster')"/>
      <BaseButton icon_type="new" @onclick="onClick('newMaster')"/>
      <BaseButton icon_type="delete" @onclick="onClick('deleteMaster')"/>
      <BaseButton icon_type="save" @onclick="onClick('saveMaster')"/>
      <BaseButton icon_type="excel" @onclick="onClick('excelMaster')"/>
    </v-col>
  </v-row>
  <v-row class="pt-1" dense>
    <v-col md="12">
      <DataGridView
        ref="grdMaster"
        :max_height="325"
        :header="headerList.grdMaster"
        sel_procedure="SP_SEL_4000050TAB1_M"
        upd_procedure="SP_UPD_4000050TAB1_M"
        :filter_paras="[
          this.modelSearchMaster.PROCESS,
        ]"
        :update_paras="[
          'PK',
          'SEQ',
          'PROCESS_ID',
          'PROCESS_NAME',
          'USE_YN',
          'FROM_DT',
          'TO_DT',
          'PROCESS_TYPE',
          'PROCESS_FEE_RATE',
          'TLG_IN_WAREHOUSE_PK',
          'DESCRIPTION',
        ]"
        @cellClick="onClick('grdMasterClick')"
      />
    </v-col>
  </v-row>
  <v-row class="pt-1" dense>
    <v-col md="8" class="d-flex align-end">
      <b>{{$t("work_process")}}</b>
    </v-col>
    <v-col md="4" class="d-flex justify-end">
      <BaseButton icon_type="search" @onclick="onClick('searchDetail')"/>
      <BaseButton icon_type="new" @onclick="onClick('newDetail')"/>
      <BaseButton icon_type="delete" @onclick="onClick('deleteDetail')"/>
      <BaseButton icon_type="save" @onclick="onClick('saveDetail')"/>
    </v-col>
  </v-row>
  <v-row class="pt-1" dense>
    <v-col md="12">
      <DataGridView
        ref="grdDetail"
        :max_height="325"
        :header="headerList.grdDetail"
        sel_procedure="SP_SEL_4000050TAB1_D"
        upd_procedure="SP_UPD_4000050TAB1_D"
        :filter_paras="[
          this.modelMaster.PK,
        ]"
        :update_paras="[
          'PK',
          'TLG_PB_PROCESS_PK',
          'WP_SEQ',
          'WP_ID',
          'WP_NAME',
          'USE_YN',
          'WI_YN',
          'WP_TYPE',
          'FINISH_PROD_YN',
          'DEF_IN_COMP_PK',
          'IN_COMP_NAME',
          'DEF_OUT_COMP_PK',
          'OUT_COMP_NAME',
          'RGB',
          'COLOR_CODE',
          'PREFIX_NM',
          'SHORT_NAME',
          'BPG_STOCK_YN',
          'MAIN_YN',
          'TAC_ABPL_PK',
          'DESCRIPTION',
        ]"
      />
    </v-col>
  </v-row>
  <alert-dialog ref="alertDialog" />  
</v-container>
</template>

<script>
import AlertDialog from '@/components/dialog/AlertDialog';
export default {
  layout: "default",
  middleware: "user",
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
  },
  components: {
    AlertDialog
  },
  data: () => ({
    headerList:{
      grdMaster: [],
      grdDetail: [],
    },
    modelSearchMaster: {
      PROCESS: null,
    },
    dataMasterList: {
      warehouseList: [],
      processTypeList: [],
    },
    dataDetailList: {
      workProcessTypeList: [],
      plCenterList: [],
    },
    modelMaster: {
      PK: null,
    }
  }),
  async created() {
    await this.initDataList();
    await this.initHeaderList();
  },
  mounted() {
  },
  watch: {
  },
  methods: {
    async onClick(pos) {
      switch(pos){
        case "searchMaster":
          this.$refs.grdMaster.loadData();
          break;
        case "newMaster":
          this.$refs.grdMaster.addRowStruct({
            SEQ: this.$refs.grdMaster.dataList.length + 1,
            USE_YN: 'Y'
          });
          break;
        case "deleteMaster":
            this.$refs.grdMaster.deleteRows();
          break;
        case "saveMaster":
          let arrDataSource  = this.$refs.grdMaster.getDataSource();
          for (let i = 0; i < arrDataSource.length; i++)
          {
              if (!this._hasValue(arrDataSource[i].PROCESS_ID) )
              {
                  this.$refs.alertDialog.showAlert("warning","warning",this.$t("pls_input_process_id_for_all_detail")); 
                  return;
              }
              if (!this._hasValue(arrDataSource[i].PROCESS_NAME) )
              {
                  this.$refs.alertDialog.showAlert("warning","warning",this.$t("pls_input_process_name_for_all_detail")); 
                  return;
              }
          }
          this.$refs.grdMaster.saveData();
          break;
        case "excelMaster":
          this.showNotification("danger", this.$t("warning"), this.$t("function_undeveloped"));
          break;
        case "grdMasterClick":        
          this.modelMaster.PK = this.$refs.grdMaster.selectedDatas[0].PK;
          if (this.$refs.grdMaster.selectedDatas[0]._rowstatus != 'i')
          {
            this.onClick("searchDetail");
          }          
          break;
        case "searchDetail":
          this.$refs.grdDetail.loadData();
          break;
        case "newDetail":
          if (this.$refs.grdMaster.selectedDatas[0]._rowstatus != 'i')
          {
             this.$refs.grdDetail.addRowStruct({
              TLG_PB_PROCESS_PK: this.modelMaster.PK,
              WP_SEQ: this.$refs.grdDetail.dataList.length + 1,
              USE_YN: 'Y'
            });
          }
          else
          {
            this.$refs.alertDialog.showAlert("warning","warning",this.$t("pls_save_process_first")); 
          }
         
          break;
        case "deleteDetail":
            this.$refs.grdDetail.deleteRows();
          break;
        case "saveDetail":
          let arrDataSource2  = this.$refs.grdDetail.getDataSource();
          for (let i = 0; i < arrDataSource2.length; i++)
          {
              if (!this._hasValue(arrDataSource2[i].WP_ID) )
              {
                  this.$refs.alertDialog.showAlert("warning","warning",this.$t("pls_input_wp_id_for_all_detail")); 
                  return;
              }
              if (!this._hasValue(arrDataSource2[i].WP_NAME) )
              {
                  this.$refs.alertDialog.showAlert("warning","warning",this.$t("pls_input_wp_name_for_all_detail")); 
                  return;
              }
          }
          this.$refs.grdDetail.saveData();
          break;
      }
    },
    
    async initDataList(){
      this.dataMasterList.warehouseList = await this._getDataList("SP_LST_4000050", ["WAREHOUSE"]);
      this.dataMasterList.processTypeList = await this._getDataList("SP_LST_4000050", ["PROCESS_TYPE"]);
      this.dataDetailList.workProcessTypeList = await this._getDataList("SP_LST_4000050", ["WORK_PROCESS"]);
      this.dataDetailList.plCenterList = await this._getDataList("SP_LST_4000050", ["TAC_ABPL"]);
    },
    
    async initHeaderList() {
      this.headerList.grdMaster =
      [
        {
          dataField: "SEQ",
          caption: this.$t("seq"),
          dataType: "number",
          formatFloat: 0,
        },
        {
          dataField: "PROCESS_ID",
          caption: this.$t("process_id"),
        },
        {
          dataField: "PROCESS_NAME",
          caption: this.$t("process_name"),
        },
        {
          dataField: "USE_YN",
          caption: this.$t("use"),
          dataType:"checkbox",
        },
        {
          dataField: "FROM_DT",
          caption: this.$t("form"),
          dataType: "date",
          format: this.curLang.DATE_FORMAT,
        },
        {
          dataField: "TO_DT",
          caption: this.$t("to"),
          dataType: "date",
          format: this.curLang.DATE_FORMAT,
        },
        {
          dataField: "PROCESS_TYPE",
          caption: this.$t("process_type"),
          lookup: {
            dataSource: this.dataMasterList.processTypeList,
            valueExpr: "PK",
            displayExpr: "NM",
          },
        },
        {
          dataField: "PROCESS_FEE_RATE",
          caption: this.$t("fee_rate"),
        },
        {
          dataField: "TLG_IN_WAREHOUSE_PK",
          caption: this.$t("warehouse"),
          lookup: {
            dataSource: this.dataMasterList.warehouseList,
            valueExpr: "PK",
            displayExpr: "NM",
          },
        },
        {
          dataField: "DESCRIPTION",
          caption: this.$t("remark"),
        },
      ];
      
      this.headerList.grdDetail =
      [
        {
          dataField: "WP_SEQ",
          caption: this.$t("seq"),
          dataType: "number",
          formatFloat: 0,
        },
        {
          dataField: "WP_ID",
          caption: this.$t("work_process_id"),
        },
        {
          dataField: "WP_NAME",
          caption: this.$t("work_process_name"),
        },
        {
          dataField: "USE_YN",
          caption: this.$t("use"),
          dataType:"checkbox",
        },
        {
          dataField: "WI_YN",
          caption: this.$t("wi_yn"),
          dataType:"checkbox",
        },
        {
          dataField: "WP_TYPE",
          caption: this.$t("work_process_type"),
          lookup: {
            dataSource: this.dataDetailList.workProcessTypeList,
            valueExpr: "CODE",
            displayExpr: "NAME",
          },
        },
        {
          dataField: "FINISH_PROD_YN",
          caption: this.$t("finish_prod_yn"),
          dataType:"checkbox",
        },
        {
          dataField: "IN_COMP_NAME",
          caption: this.$t("in_comp_name"),
        },
        {
          dataField: "OUT_COMP_NAME",
          caption: this.$t("out_comp_name"),
        },
        {
          dataField: "RGB",
          caption: this.$t("rgb"),
        },
        {
          dataField: "PREFIX_NM",
          caption: this.$t("suffix"),
        },
        {
          dataField: "SHORT_NAME",
          caption: this.$t("short_name"),
        },
        {
          dataField: "BPG_STOCK_YN",
          caption: this.$t("stock_yn"),
          dataType:"checkbox",
        },
        {
          dataField: "MAIN_YN",
          caption: this.$t("main_yn"),
          dataType:"checkbox",
        },
        {
          dataField: "TAC_ABPL_PK",
          caption: this.$t("pl_center"),
          lookup: {
            dataSource: this.dataDetailList.plCenterList,
            valueExpr: 'PK',
            displayExpr: 'NM'
          },
        },
        {
          dataField: "DESCRIPTION",
          caption: this.$t("remark"),
        },
      ];
    },
  },
};
</script>