<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">

    <v-row align="center" justify="space-between" no-gutters>               
      <v-col md="12">
        <v-card class="pa-2 py-0 rounded" outlined tile>
            <v-row align="center" justify="space-between" >
              <v-col md="4" class="pt-3">
                <BaseSelect
                  :label="$t('company')"
                  v-model="modelSearch.P_TCO_COMPANY_PK"
                  :lstData="dataList.lstCompany1"
                  item-text="TEXT"
                  item-value="PK"
                  @change="onChangeField('lstCompany1')"
                />                         
              </v-col>
              <v-col md="2" class="pt-3">
                <BaseSelect
                  :label="$t('biz_center')"
                  v-model="modelSearch.P_TCO_BUSPLACE_PK"
                  :lstData="dataList.lstBizCenter1"
                  item-text="TEXT"
                  item-value="PK"                            
                />                             
              </v-col>
              <v-col md="2"  class="pt-3">
                                                                                    
              </v-col>
              <v-col md="4" class="pt-3">  
                    <v-row justify="end" class="mr-1"> 
                        <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClickButton('btnSearch01')"/> 
                    </v-row>                                                                                                  
                </v-col>  
                                        
            </v-row> 
            <v-row align="center" justify="space-between" > 
              <v-col md="2"  class="pt-0">
               <BaseInput v-model="modelSearch.P_RO_NO" :label="$t('ro_no')" @keyPressEnter="onClickButton('btnSearch01')" />                                                           
              </v-col>    
              <v-col md="2"  class="pt-0">
                  <BaseDatePicker v-model="modelSearch.P_RO_FROM_DT" :label="$t('ro_date_from')"  />                                                                        
              </v-col>
              <v-col md="2"  class="pt-0">
                <BaseDatePicker v-model="modelSearch.P_RO_TO_DT" :label="$t('ro_date_to')"   />                                                  
              </v-col>           
              <v-col md="2"  class="pt-0">
               <BaseInput v-model="modelSearch.P_CLEARANCE_NO" :label="$t('clearance_no')" @keyPressEnter="onClickButton('btnSearch01')" />                                                           
              </v-col> 
              <v-col md="2"  class="pt-0">
                <BaseSelect
                  :label="$t('allow_out_yn')"
                  v-model="modelSearch.P_ALLOW_OUT_YN"
                  :lstData="dataList.lstYesNo"
                  item-text="NAME"
                  item-value="CODE"                            
                />                                                            
              </v-col>  
              <v-col md="2"  class="pt-0">                                                                    
              </v-col>                                                  
            </v-row>                            
        </v-card>
       
      </v-col>
    </v-row>  
               
    <v-row align="center" justify="space-between" class="pa-0">
      <v-col cols="12" class="pt-0">
        <DataGridView
          column-resizing-mode="widget"
          ref="grdDetail01"                   
          sel_procedure="CW_SEL_CS30200_1"
          upd_procedure=""
          @setDataSource="onAfterLoad('1')"
          select_mode="Single"
          :auto_load="false"
          :max_height="limitHeight1"
          @cellClick="onCellClickGrd01"
          :filter_paras="[
              this.modelSearch.P_TCO_COMPANY_PK,
              this.modelSearch.P_TCO_BUSPLACE_PK,
              this.modelSearch.P_RO_NO,
              this.modelSearch.P_RO_FROM_DT,
              this.modelSearch.P_RO_TO_DT,
              this.modelSearch.P_CLEARANCE_NO,
              this.modelSearch.P_ALLOW_OUT_YN                           
            ]"                   
          :update_paras="[ 
            'PK'                       
            ]"
        :header="[           
          {dataField: 'CONSIGNOR',caption: this.$t('consignor'), allowEditing: false },                                              
          {dataField: 'RO_NO',caption: this.$t('ro_no'), allowEditing: false },   
          {dataField: 'RO_DATE',caption: this.$t('ro_date'), allowEditing: false, dataType: 'date' },                     
          {dataField: 'BL_NO',caption: this.$t('bl_no'), allowEditing: false },
          {dataField: 'RO_M_PK',caption: 'RO_M_PK', allowEditing: false, visible: false },          
          {dataField: 'P_COUNT',caption: this.$t('p_count'), allowEditing: false, formatFloat: 0 },  
          {dataField: 'QTY',caption: this.$t('qty'), allowEditing: false, formatFloat: 3 },                                        
          {dataField: 'ITEM_COUNT',caption: this.$t('item_count'), allowEditing: false, formatFloat: 0 }                                                                        
        ]"                        
        />
      </v-col>
    </v-row>
    <v-row align="center" justify="space-between" > 
      <v-col md="4"  class="pt-0">
                                                                          
      </v-col>
      <v-col md="2" class="pt-0">
                      
      </v-col>  
      <v-col md="6" class="pt-3">  
            <v-row justify="end" class="mr-1">                                                         
                <BaseButton icon_type="save" :btn_text="$t('update')" :disabled="isProcessing" @onclick="onClickButton('btnUpdate11')"/>                                                                                
            </v-row>                                                                                                  
        </v-col>                                                       
    </v-row>  
    <v-row align="center" justify="space-between" class="pa-0">
      <v-col cols="12" class="pt-0">
        <DataGridView
          column-resizing-mode="widget"
          ref="grdDetail11"                   
          sel_procedure="CW_SEL_CS30200_2"
          upd_procedure="CW_UPD_CS30200_2"
          @setDataSource="onAfterLoad('2')"
          select_mode="Multiple"
          :auto_load="false"
          :max_height="limitHeight2"
                    
          :filter_paras="[
              this.modelSearch.P_TLG_RO_M_PK,                                 
            ]"                   
          :update_paras="[ 
            'ITEM_CODE','ITEM_NAME','UOM','W_COUNT','P_COUNT','QTY','CLEARANCE_NO','CLEARANCE_DT','ALLOW_OUT_YN','CLEARANCE_REMARK'
            ,'CLEARANCE_UPD_BY','CLEARANCE_UPD_DT','TLG_RO_D_PK','TLG_RO_M_PK'              
            ]"
        :header="[   
          {dataField: 'ITEM_CODE',caption: this.$t('item_code'), allowEditing: false },  
          {dataField: 'ITEM_NAME',caption: this.$t('item_name'), allowEditing: false },  
          {dataField: 'UOM',caption: this.$t('unit'), allowEditing: false},
          {dataField: 'W_COUNT',caption: this.$t('w_count'), allowEditing: true, formatFloat: this.cwCommonParam.CW_F_NUM1 },
          {dataField: 'P_COUNT',caption: this.$t('count'), allowEditing: true, formatFloat: this.cwCommonParam.CW_F_NUM2 },
          {dataField: 'QTY',caption: this.$t('qty'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3 },                                                                                                   
          {dataField: 'CLEARANCE_NO',caption: this.$t('clearance_no'), allowEditing: true },      
          {dataField: 'CLEARANCE_DT',caption: this.$t('clearance_dt'), allowEditing: true,     dataType:'date' },                                                                                     
          {dataField: 'ALLOW_OUT_YN',caption: this.$t('allow_out_yn'), allowEditing: true,     dataType:'checkbox' },                                          
          {dataField: 'CLEARANCE_REMARK',caption: this.$t('clearance_remark'), allowEditing: true },                                                   
          {dataField: 'CLEARANCE_UPD_BY',caption: this.$t('clearance_upd_by'), allowEditing: false },     
          {dataField: 'CLEARANCE_UPD_DT',caption: this.$t('clearance_upd_dt'), allowEditing: false, dataType: 'date' },                                              
          {dataField: 'TLG_RO_D_PK',caption: 'TLG_RO_D_PK', allowEditing: false, visible: false },                        
          {dataField: 'TLG_RO_M_PK',caption: 'TLG_RO_M_PK', allowEditing: false, visible: false }                                                                                  
        ]"                        
        />
      </v-col>
    </v-row>               
           
    <confirm-dialog ref="confirmDialog" @onConfirm="onClickButton('btnAgreeCF')"></confirm-dialog>
    <alert-dialog ref="alertDialog"></alert-dialog>
    
  </v-container>
</template>

<script>
import ConfirmDialog from "@/components/dialog/ConfirmDialog";
import AlertDialog from "@/components/dialog/AlertDialog";



export default {
  layout: "default",
  middleware: "user",

  components: {
    ConfirmDialog,
    AlertDialog
  },
  data: () => ({
    dataList: {
      lstCompany1: [],
      lstBizCenter1: [],
      lstYesNo:[],
      lstTotalAllocation:[],
      selectedDatas:[]
    },
    selectedTab: "1",
    CustomerType: "",
    chkCheckAll1: false,
       
  
    modelSearch:{
      P_TCO_COMPANY_PK: "",
      P_TCO_BUSPLACE_PK: "",            
      P_RO_NO: "",
      P_RO_FROM_DT: "",
      P_RO_TO_DT: "",
      P_CLEARANCE_NO: "",
      P_ALLOW_OUT_YN: "",
      P_TLG_RO_M_PK: "",
      P_RODO_TYPE: "",
    },

    

    objClick: "",
    
    cellDblClickGrdDetail: {}
  }),
  created() {
    /*TODO: */ 
    this.dataList.lstYesNo = [{CODE: '', NAME: this.$t('all')},{CODE: 'Y', NAME: this.$t('yes')}, {CODE: 'N', NAME: this.$t('no')}];
  
    this.SYS_SEL_LIST_COMPANY([this.user.PK]); 
         
    //this.getListCodes();
   },


  watch: {
   
  },
  mounted() {
  
    /*TODO: */
  },
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    limitHeight1() {
      return this.windowHeight * 0.33;
    },
    limitHeight2() {
      return this.windowHeight * 0.33;
    },
    cwCommonParam() {
      return {...this.$store.getters["auth/cwCommonParam"]}
    }
  },
  methods: {
    //========================================================
    onCellClickGrd01(_event){
      this.modelSearch.P_TLG_RO_M_PK = _event.data.TLG_RO_M_PK;
      this.onClickButton("btnSearch11");
    },

    onAfterLoad(id)
    {
      switch (id)
      {
        case '1':
            //this.returnRows1 = this.$refs.grdDetail01.getDataSource().length;
          break;
        case '2':
          ///this.returnRows2 = this.$refs.grdDetail02.getDataSource().length;
          break;
        
      }
      
    },

      
    onClickButton(obj) {
      switch (obj) {
        case "btnSearch01":
          this.$refs.grdDetail01.loadData();  
          this.$refs.grdDetail11.Clear();      
          break;
        case "btnSearch11":
          this.$refs.grdDetail11.loadData();        
          break;   
       
        case "btnUpdate11":
          this.$refs.grdDetail11.saveData();        
          break;
       
        case "btnProcess":
          this.objClick = "btnProcess";
          this.$refs.confirmDialog.showConfirm(
            this.$t("do_you_want_process_data")
          );
          break;
        case "btnConfirm":
          this.objClick = "btnConfirm";
          this.$refs.confirmDialog.showConfirm(
            this.$t("do_you_want_confirm")
          );
          break;  
        case "btnCancel":
          this.objClick = "btnCancel";
          this.$refs.confirmDialog.showConfirm(
            this.$t("do_you_want_cancel")
          );
          break;   
         
        case "btnAgreeCF":    
          if (this.objClick == "btnProcess") {
            this.onProcess("LOAD");          
          } else if (this.objClick == "btnConfirm") {
            this.onProcess("CONFIRM");  
          } else if (this.objClick == "btnCancel") {
            this.onProcess("CANCEL");  
          } 
          
          break;        
      }
    },
    async onProcess(action) {
      const dso = {
        type: "process",
        updpro: "CW_PRO_CS93020_LOAD",
        para: [action,
              this.modelSearch.P_TCO_COMPANY_PK,
              this.modelSearch.P_TCO_BUSPLACE_PK,
              this.modelSearch.P_MONTH
              ],
      };
      let row = await this._dsoCall(dso, action, false);
      if (row) {
        this.showNotification("success","Information",this.$t("success"));
        this.$refs.grdDetail01.Clear();   
        this.$refs.grdDetail02.Clear(); 
        this.$refs.grdDetail11.Clear(); 
        this.$refs.grdDetail12.Clear();       
      }
    },

    onChangeField(obj) {
      switch (obj) {   
        case "lstCompany1":
          this.LG_SEL_WMS_BIZ([
            this.modelSearch.P_TCO_COMPANY_PK
          ]);
          break;         
      }
    },

     
     /*NOTE: */
    async SYS_SEL_LIST_COMPANY(_param) {
      const dso = {
        type: "list",
        selpro: "SYS_SEL_LIST_COMPANY",
        para: _param,
      };
      this.dataList.lstCompany1 = await this._dsoCall(dso, "select", false);
      if (this.dataList.lstCompany1.length > 0) {
        this.modelSearch.P_TCO_COMPANY_PK = this.dataList.lstCompany1[0]["PK"];        
      }
      this.onChangeField("lstCompany1");
    },
     /*NOTE: */
    async LG_SEL_WMS_BIZ(_param) {
      const dso = {
        type: "list",
        selpro: "LG_SEL_WMS_BIZ",
        para: _param,
      };
      this.dataList.lstBizCenter1 = await this._dsoCall(dso, "select", false);
      if (this.dataList.lstBizCenter1.length > 0) {
        this.modelSearch.P_TCO_BUSPLACE_PK = this.dataList.lstBizCenter1[0]["PK"];        
      }    
      //this.$refs.grdDetail01.reRender(); 
    },
    async getListCodes() {
      let lstCommoncode = await this._getCommonCode2( ['LGCM0100','LGCM0130'],  this.user.TCO_COMPANY_PK  );
   
    },
    
  }
};
</script>

<style>
.btn {
  min-width: 100px;
  min-height: 30px;
  max-width: 100px;
  max-height: 30px;
}
</style>
