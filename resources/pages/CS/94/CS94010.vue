<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">
    <BaseTabs>
      <BaseTab :name="$t('consignor_pallet_checking')">
        <v-row align="center" justify="space-between" no-gutters>               
          <v-col md="12">
            <v-card class="pa-2 py-0 rounded" outlined tile>
                <v-row align="center" justify="space-between" >
                  <v-col md="3" class="pt-3">
                    <BaseSelect
                      :label="$t('company')"
                      v-model="modelSearch01.P_TCO_COMPANY_PK"
                      :lstData="dataList.lstCompany1"
                      item-text="TEXT"
                      item-value="PK"
                      @change="onChangeField('lstCompany1')"
                    />                         
                  </v-col>
                  <v-col md="3" class="pt-3">
                    <BaseSelect
                      :label="$t('biz_center')"
                      v-model="modelSearch01.P_TCO_BUSPLACE_PK"
                      :lstData="dataList.lstBizCenter1"
                      item-text="TEXT"
                      item-value="PK"                            
                    />                             
                  </v-col>
                  <v-col md="2" class="pt-3">  
                      <BaseInput v-model="modelSearch01.P_TCO_BUSPARTNER_NAME" :label="$t('consignor')"/>
                  </v-col> 
                
                  <v-col md="4" class="pt-3">  
                      <v-row justify="end" class="mr-1"> 
                          <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClickButton('btnSearch01')"/>  
                          <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="isProcessing"  @onclick="onClickButton('btnDelete01')"/>
                      </v-row>                                                                                                  
                    </v-col>  
                                            
                </v-row>       
                <v-row align="center" justify="space-between" >              
                  <v-col md="2" class="pt-0">  
                      <BaseInput v-model="modelSearch01.P_RO_NO" :label="$t('ro_no')" @keyPressEnter="onClickButton('btnSearch01')" />
                  </v-col> 
                  <v-col md="2" class="pt-0">  
                      <BaseInput v-model="modelSearch01.P_RI_NO" :label="$t('ri_no')" @keyPressEnter="onClickButton('btnSearch01')" />
                  </v-col>  
                  <v-col md="2"  class="pt-0">
                    <BaseDatePicker v-model="modelSearch01.P_FROM_DATE" start :label="$t('ri_date_from')"  />                                                                                        
                  </v-col>
                  <v-col md="2"  class="pt-0">
                    <BaseDatePicker v-model="modelSearch01.P_TO_DATE" default :label="$t('ri_date_to')"  />                                                                        
                  </v-col>
                  <v-col md="2" class="pt-0">
                    <BaseSelect
                      :label="$t('map_status')"
                      v-model="modelSearch01.P_STATUS"
                      :lstData="dataList.lstStatus"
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
        <v-row align="center" justify="space-between" no-gutters>               
          <v-col md="12">
                
                <v-row align="center" justify="space-between" class="pa-0">
                  <v-col cols="12" class="pt-0">
                    <DataGridView
                      column-resizing-mode="widget"
                      ref="grdDetail01"                   
                      sel_procedure="CW_SEL_CS94010_1_NOCACHE"
                      upd_procedure=""
                      @setDataSource="onAfterLoad('1')"
                      select_mode="Multiple"
                      :auto_load="false"
                      :max_height="limitHeight1"
                      @cellClick="onCellClickGrd01"
                      :filter_paras="[
                          this.modelSearch01.P_TCO_COMPANY_PK,
                          this.modelSearch01.P_TCO_BUSPLACE_PK,
                          this.modelSearch01.P_TCO_BUSPARTNER_PK,
                          this.modelSearch01.P_RO_NO,
                          this.modelSearch01.P_RI_NO,
                          this.modelSearch01.P_FROM_DATE,
                          this.modelSearch01.P_TO_DATE,
                          this.modelSearch01.P_STATUS                                       
                        ]"                   
                      :update_paras="[ 
                        'PK'                       
                        ]"
                    :header="[           

                      {dataField: 'RO_NO',caption: this.$t('ro_no'), allowEditing: false, allowMerge:true },                                              
                      {dataField: 'RI_NO',caption: this.$t('ri_no'), allowEditing: false, allowMerge:true },                        
                      {dataField: 'RI_DATE',caption: this.$t('ri_date'), allowEditing: false, dataType: 'date', allowMerge:true },                      
                      {dataField: 'SEQ',caption: this.$t('seq'), allowEditing: false },                                     
                      {dataField: 'ITEM_CODE',caption: this.$t('item_code'), allowEditing: false },                                     
                      {dataField: 'ITEM_NAME',caption: this.$t('item_name'), allowEditing: false },                                                       
                      {dataField: 'W_COUNT',caption: this.$t('w_count'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM1 },
                      {dataField: 'P_COUNT',caption: this.$t('count'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2 },
                      {dataField: 'QTY',caption: this.$t('qty'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3 },  
                      {dataField: 'PALLET_QTY',caption: this.$t('pallet_numbers'), allowEditing: false, formatFloat: 0 },
                      {dataField: 'CONS_PALLET_QTY',caption: this.$t('cons_pallet_numbers'), allowEditing: false, formatFloat: 0 }                      
                    ]"                        
                    />
                  </v-col>
                </v-row>
                
                <v-row align="center" justify="space-between" class="pa-0">
                  <v-col cols="6" class="pt-0">
                    <v-row dense>
                      <v-col md="4">
                        <b class="textColor1">{{ this.$t("consignor_barcode_map") }}</b>
                      </v-col>
                     
                      <v-col md="8">
                        <div class="d-flex justify-end">
                          <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="isProcessing"  @onclick="onClickButton('btnDelete02')"/>
                        </div>
                      </v-col>
                    </v-row> 
                    <v-row align="center" justify="space-between" class="pa-0">
                      <v-col cols="12" class="pt-0">
                        <DataGridView
                          column-resizing-mode="widget"
                          ref="grdDetail11"                   
                          sel_procedure="CW_SEL_CS94010_2_NOCACHE"
                          upd_procedure=""
                          @setDataSource="onAfterLoad('2')"
                          select_mode="Multiple"
                          :auto_load="false"
                          :max_height="limitHeight2"
                          @cellClick="onCellClickGrd11"          
                          :filter_paras="[
                              this.modelSearch01.P_TCO_COMPANY_PK,
                              this.modelSearch01.P_TCO_BUSPLACE_PK,
                              this.modelSearch01.P_TCO_BUSPARTNER_PK,
                              this.modelSearch01.P_TLG_RO_IN_REQ_D_PK,                     
                              this.modelSearch01.P_STATUS                                    
                            ]"                   
                          :update_paras="[ 
                                      
                            ]"
                        :header="[      
                          {dataField: 'SEQ',caption: this.$t('seq'), allowEditing: false },                                     
                          {dataField: 'PALLET_NO',caption: this.$t('pallet_no'), allowEditing: false },                                     
                          {dataField: 'LOCATION_ID',caption: this.$t('location'), allowEditing: false },                                                       
                          {dataField: 'CONS_PALLET_NO',caption: this.$t('cons_pallet_no'), allowEditing: false },
                          {dataField: 'W_COUNT',caption: this.$t('w_count'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM1 },
                          {dataField: 'P_COUNT',caption: this.$t('count'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2 },
                          {dataField: 'QTY',caption: this.$t('qty'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3 },
                          {dataField: 'SCAN_BY',caption: this.$t('scan_by'), allowEditing: false },                                                       
                          {dataField: 'SCAN_DT',caption: this.$t('scan_dt'), allowEditing: false },                                                                                         
                        ]"                        
                        />
                      </v-col>
                    </v-row>
                  </v-col>  
                  <v-col cols="6" class="pt-0">
                    <v-row dense>
                      <v-col md="4">
                        <b class="textColor1">{{ this.$t("lost_barcode_scan") }}</b>
                      </v-col>
                     
                      <v-col md="8">
                        <div class="d-flex justify-end">
                          <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="isProcessing"  @onclick="onClickButton('btnDelete03')"/>
                          <BaseButton icon_type="save" :btn_text="$t('make_slip')" :disabled="isProcessing"  @onclick="onClickButton('btnMakeSlip03')"/>
                        </div>
                      </v-col>
                    </v-row> 
                    <v-row align="center" justify="space-between" class="pa-0">  
                      <v-col cols="12" class="pt-0">
                        <DataGridView
                          column-resizing-mode="widget"
                          ref="grdDetail21"                   
                          sel_procedure="CW_SEL_CS94010_3_NOCACHE"
                          upd_procedure=""
                          @setDataSource="onAfterLoad('3')"
                          select_mode="Multiple"
                          :auto_load="false"
                          :max_height="limitHeight2"
                                    
                          :filter_paras="[
                              this.modelSearch01.P_TCO_COMPANY_PK,
                              this.modelSearch01.P_TCO_BUSPLACE_PK,
                              this.modelSearch01.P_TCO_BUSPARTNER_PK,
                              this.modelSearch01.P_TLG_RO_IN_REQ_D_PK,                     
                              this.modelSearch01.P_STATUS                                    
                            ]"                   
                          :update_paras="[ 
                                      
                            ]"
                        :header="[      
                          {dataField: 'SEQ',caption: this.$t('seq'), allowEditing: false },                                     
                          {dataField: 'PALLET_NO',caption: this.$t('pallet_no'), allowEditing: false },
                          {dataField: 'LOCATION_ID',caption: this.$t('location'), allowEditing: false },
                          {dataField: 'CONS_PALLET_NO',caption: this.$t('cons_pallet_no'), allowEditing: false },                      
                          {dataField: 'SCAN_BY',caption: this.$t('scan_by'), allowEditing: false },                                                       
                          {dataField: 'SCAN_DT',caption: this.$t('scan_dt'), allowEditing: false },                  
                        ]"                        
                        />
                      </v-col>
                    </v-row>  
                  </v-col>  
                </v-row>

          </v-col>
        </v-row>                
      </BaseTab>
      
    </BaseTabs>    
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

  async asyncData({ route }) {
    return {
      p_type: route.query.P_TYPE
    }
  },

  components: {
    ConfirmDialog,
    AlertDialog
  },
  data: () => ({
    dataList: {
      lstCompany1: [],
      lstBizCenter1: [],
      lstTotalAllocation:[],
      selectedDatas:[],
      lstStatus: [],
      lstTransType: []
    },
    selectedTab: "1",
    CustomerType: "",
    chkCheckAll1: false,

    isHideAMT: true,
       
    modelSet: {            
      P_ALLOCATION_01: 0,
      P_ALLOCATION_02: 0,
    },
    modelSearch01:{
      P_TCO_COMPANY_PK: "",
      P_TCO_BUSPLACE_PK: "",
      P_TCO_BUSPARTNER_PK: "",
      P_TCO_BUSPARTNER_NAME: "",
      P_RI_NO: "",
      P_FROM_DATE: "",
      P_TO_DATE: ""      ,
      P_EMP_SEARCH: "",
      P_MANAGER_SEARCH: "",
      P_ITEM_SEARCH: "",
      
      P_TRUCK_NO: "",
      P_RO_NO: "",
      P_THR_EMP_PK: "",
      P_TOTAL_ALLOCATION: "",
      P_RODO_M_PK: "",
      P_RODO_TYPE: "",
      P_STATUS: "",
      P_TLG_RO_IN_REQ_D_PK: "",
      P_TLG_RO_IN_REQ_DD_PK: ""
    },

    modelSearch02:{
      P_TCO_COMPANY_PK: "",
      P_TCO_BUSPLACE_PK: "",
      P_TCO_BUSPARTNER_PK: "",
      P_TCO_BUSPARTNER_NAME: "",
      P_RI_NO: "",
      P_RO_NO: "",
      P_FROM_DATE: "",
      P_TO_DATE: ""      ,
      
      P_TRANS_TYPE: "",
      P_SLIP_NO: "",
      P_FROM_TR_DATE: "",
      P_TO_TR_DATE: "",
      P_PALLET_NO: "",
      P_ITEM: "",
      P_TLG_RO_IN_REQ_DD_PK: ""
    },
    
    objClick: "",
    
    cellDblClickGrdDetail: {}
  }),
  created() {
    /*TODO: */ 
    this.dataList.lstStatus = [{CODE: '', NAME: this.$t('all')},{CODE: '1', NAME: this.$t('yes')}, {CODE: '0', NAME: this.$t('no')}];    
    this.dataList.lstTransType = [{CODE: '', NAME: this.$t('all')},{CODE: 'I200', NAME: this.$t('divide_pallet')}, {CODE: 'I60', NAME: this.$t('moving_location')}, {CODE: 'I70', NAME: this.$t('exchange_in')}];    
    this.SYS_SEL_LIST_COMPANY([this.user.PK]);     
    this.isHideAMT = (this.p_type == 1);
    //console.log(this.p_type);     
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
      return this.windowHeight * 0.3;
    },
    limitHeight2() {
      return this.windowHeight * 0.35;
    },
    limitHeight3() {
      return this.windowHeight * 0.7;
    },
    cwCommonParam() {
      return {...this.$store.getters["auth/cwCommonParam"]}
    }
  },
  methods: {
    //========================================================
    onCellClickGrd01(_event){
      this.modelSearch01.P_TLG_RO_IN_REQ_D_PK = _event.data.PK;
      this.onClickButton("btnSearch11");
      this.onClickButton("btnSearch21");
    },
    onCellClickGrd11(_event){
     // this.modelSearch01.P_TLG_RO_IN_REQ_DD_PK = _event.data.PK;
      //this.onClickButton("btnSearch21");
    },
    onAfterLoad(id)
    {
      switch (id)
      {
        case '1':
            //this.returnRows1 = this.$refs.grdDetail01.getDataSource().length;
            // if (this.$refs.grdDetail01.getDataSource().length > 0)
            // {
            //   this.modelSearch01.P_TLG_RO_IN_REQ_D_PK = this.$refs.grdDetail01.getDataSource()[i].PK;
            //   this.onClickButton("btnSearch11");
            // }
          break;
        case '2':
          ///this.returnRows2 = this.$refs.grdDetail02.getDataSource().length;
          break;
        case '3':
          //this.returnRows3 = this.$refs.grdDetail03.getDataSource().length;
          break;
        case '4':
          //this.returnRows4 = this.$refs.grdDetail04.getDataSource().length;
          break;        
      }
      
    },

    onSetData11()
    {
      let arrRowSelected =  this.$refs.grdDetail11.getSelectRowsData();
      if (arrRowSelected.length == 0)
      {
        this.$refs.alertDialog.showAlert("warning", "warning", this.$t("please_select_detail_first"));
        return;
      }
      else
      {
        this.$refs.grdDetail11.getSelectRowsData().forEach((element) => {
          this.$refs.grdDetail11.setCellValue('ALLOCATE_PERCENT',this.modelSet.P_ALLOCATION_01,element.TLG_CW_EMP_MAP_PK, 'TLG_CW_EMP_MAP_PK');  
        });       
      }
    },

   onSetData12()
    {
      let arrRowSelected =  this.$refs.grdDetail12.getSelectRowsData();
      if (arrRowSelected.length == 0)
      {
        this.$refs.alertDialog.showAlert("warning", "warning", this.$t("please_select_detail_first"));
        return;
      }
      else
      {
        this.$refs.grdDetail12.getSelectRowsData().forEach((element) => {
          this.$refs.grdDetail12.setCellValue('ALLOCATE_PERCENT',this.modelSet.P_ALLOCATION_02,element.TLG_CW_EMP_MAP_PK, 'TLG_CW_EMP_MAP_PK');  
        });       
      }
    },
       
    onClickButton(obj) {
      switch (obj) {
        case "btnSearch01":
          this.$refs.grdDetail01.loadData();  
          this.$refs.grdDetail11.Clear();                 
          this.$refs.grdDetail21.Clear();
          break;
        case "btnSearch11":
          this.$refs.grdDetail11.loadData();        
          break;         
        case "btnSearch21":
          this.$refs.grdDetail21.loadData();        
          break;  
        case "btnSearch02":
          this.$refs.grdDetail02.loadData();        
          break;            
        case "btnDelete01":
          this.objClick = "btnDelete01";        
          let selectedData = this.$refs.grdDetail01.getSelectRowsData();
          if (selectedData.length > 0 )
          {  
            let lstPK = selectedData.map(q => {
                return q["PK"];
              }).join('/');                     
             this.modelSearch01.P_LIST_PK = lstPK;
             this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_delete_selected_data") ); 
          }
          else
          {
            this.$refs.alertDialog.showAlert("warning", "warning", this.$t("please_select_detail_first"));
            return;
          }
                     
          break;  
        case "btnDelete02":
          this.objClick = "btnDelete02";        

          let selectedData2 = this.$refs.grdDetail11.getSelectRowsData();
          if (selectedData2.length > 0 )
          {          
            let lstPK = selectedData2.map(q => {
                return q["PK"];
              }).join('/'); 

             this.modelSearch01.P_LIST_PK = lstPK;
             this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_delete_selected_data") ); 
          }
          else
          {
            this.$refs.alertDialog.showAlert("warning", "warning", this.$t("please_select_detail_first"));
            return;
          }
                     
          break;    
        case "btnDelete03":
          this.objClick = "btnDelete03";        
          let selectedData3 = this.$refs.grdDetail21.getSelectRowsData();
          if (selectedData3.length > 0 )
          {          
            let lstPK = selectedData3.map(q => {
                return q["PK"];
              }).join('/'); 
             this.modelSearch01.P_LIST_PK = lstPK;
             this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_delete_selected_data") ); 
          }
          else
          {
            this.$refs.alertDialog.showAlert("warning", "warning", this.$t("please_select_detail_first"));
            return;
          }
                     
          break;  
        case "btnMakeSlip03":
          this.objClick = "btnMakeSlip03";        
         
          let selectedData4 = this.$refs.grdDetail21.getSelectRowsData();
          if (selectedData4.length > 0 )
          {          
            let lstPK = selectedData4.map(q => {
                return q["PK"];
              }).join('/'); 
             this.modelSearch01.P_LIST_PK = lstPK;
             this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_confirm_selected_data") ); 
          }
          else
          {
            this.$refs.alertDialog.showAlert("warning", "warning", this.$t("please_select_detail_first"));
            return;
          }
                     
          break;       
        case "btnCancel":
          this.objClick = "btnCancel";
          this.$refs.confirmDialog.showConfirm(
            this.$t("do_you_want_cancel")
          );
          break;   
         
        case "btnAgreeCF":    
          if (this.objClick == "btnDelete01") {
            this.onProcess("DELETE01"); 
          } else if (this.objClick == "btnDelete02") {
            this.onProcess("DELETE02");  
          } else if (this.objClick == "btnDelete03") {
            this.onProcess("DELETE03");  
          } else if (this.objClick == "btnMakeSlip03") {
            this.onProcess("MAKESLIP03");               
          } else if (this.objClick == "btnCancel") {
            this.onProcess("CANCEL");  
          } 
          
          break;        
      }
    },
   
    async onProcess(action) {
     
      const dso = {
        type: "process",
        updpro: "CW_PRO_CS94010_01",
        para: [action,
              this.modelSearch01.P_LIST_PK              
              ],
      };
      let row = await this._dsoCall(dso, action, false);
      if (row) {
        this.showNotification("success","Information", this.$t(row[0].RTN_MESS));
        if (action == 'DELETE01' )
        {
          this.$refs.grdDetail01.loadData();   
          this.$refs.grdDetail11.Clear(); 
          this.$refs.grdDetail21.Clear();      
        }
        else if (action == 'DELETE02' )
        {
          this.$refs.grdDetail01.loadData();   
          this.$refs.grdDetail11.loadData();           
        }
        else if (action == 'DELETE03' )
        {  
          this.$refs.grdDetail21.loadData();           
        }
        else if (action == 'MAKESLIP03' )
        {  
          this.$refs.grdDetail01.loadData();  
          this.$refs.grdDetail11.loadData();  
          this.$refs.grdDetail21.loadData();           
        }
         
      }
    },

    onChangeField(obj) {
      switch (obj) {   
        case "lstCompany1":
          this.LG_SEL_WMS_BIZ([
            this.modelSearch01.P_TCO_COMPANY_PK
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
        this.modelSearch01.P_TCO_COMPANY_PK = this.dataList.lstCompany1[0]["PK"];        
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
        this.modelSearch01.P_TCO_BUSPLACE_PK = this.dataList.lstBizCenter1[0]["PK"];        
      }    
      //this.$refs.grdDetail01.reRender(); 
    },
   
    async getListCodes() {
     // let lstCommoncode = await this._getCommonCode2( ['LGCM0100','LGCM0130'],  this.user.TCO_COMPANY_PK  );    
    },
    
  }
};
</script>
<style>
.textColor1 {
  color: #0091ea;
}

.textColor3 {
  color: #0091ea;
}

.textColor2 {
  color: #ff0000;
}
.btn {
  min-width: 100px;
  min-height: 30px;
  max-width: 100px;
  max-height: 30px;
}
</style>
