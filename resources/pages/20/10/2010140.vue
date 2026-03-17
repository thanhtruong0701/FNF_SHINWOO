<template>
  <v-container fluid class="px-0 pt-0">    
    <v-row align="center" justify="space-between" no-gutters  v-show="true" >
       <v-col :md="cols_left" class="pa-1 py-0" v-show="this.isShowLeft">
          <v-card class="pa-1 py-0" outlined tile :height="heightLeft" >
            <v-row align="center" justify="space-between" no-gutters class="py-1">
                <v-col md="6" class="px-2 py-1" align="right">
                  <BaseSelect
                        :label="$t('factory')"
                        v-model="modelSearch1.P_FACTORY"
                        :lstData="dataList.lstFactory"
                        item-text="TEXT"
                        item-value="PK"
                    />     
                </v-col> 
                
                <v-col md="2" class="px-2 py-1" align="right">
                  <v-row justify="end" class="mr-1">          
                    <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onSearch('grdDetail01')"/>                   
                  </v-row>   
                </v-col> 
                <v-col md="2" class="px-2 py-1">
                  <BaseDatePicker :label="$t('order_date')" v-model="P_ORDER_DATE" default />                  
                </v-col>
                <v-col md="2" class="px-2 py-1" align="right">
                  <v-row justify="end" class="mr-1">                              
                    <BaseButton icon_type="process" :btn_text="$t('create_so')" :disabled="isProcessing" @onclick="onCreateSO"/>
                  </v-row>   
                </v-col>                                    
            </v-row>
            <v-row align="center" justify="space-between" no-gutters class="py-1">
              <v-col md="6" class="px-2 py-1">               
                  <BaseInput :label="$t('slip_no')" v-model="modelSearch1.P_SLIP_NO" />                                                 
              </v-col>            
               <v-col md="6" class="px-2 py-1">               
                  <BaseInput :label="$t('partner_no')" v-model="modelSearch1.P_PARTNER" />                                                 
              </v-col>      
            </v-row>
            <v-row align="center" justify="space-between" no-gutters class="py-1">
                <v-col md="3" class="px-2 py-1">
                  <BaseDatePicker :label="$t('plan_date_from')" v-model="modelSearch1.P_FROM_DT" start />                  
                </v-col>
                <v-col md="3" class="px-2 py-1">
                  <BaseDatePicker :label="$t('plan_date_to')" v-model="modelSearch1.P_TO_DT" default />                   
                </v-col>                
              <v-col md="6" class="px-2 py-1">               
                  <BaseInput :label="$t('item')" v-model="modelSearch1.P_ITEM" />                                                 
              </v-col>  
            </v-row>            
            <v-row align="center" justify="space-between" no-gutters class="py-1">
              <v-col md="12" class="py-1">
                <DataGridView
                    column-resizing-mode="widget"
                    ref="grdDetail01"                   
                    sel_procedure="LG_SEL_2010140_1_NOCACHE"
                    upd_procedure=""
                    select_mode="Multiple"
                    :auto_load="false"                  
                    :max_height="heightGrdUser"                         
                

                    :filter_paras="[
                      modelSearch1.P_FACTORY,
                      modelSearch1.P_FROM_DT,
                      modelSearch1.P_TO_DT,
                      modelSearch1.P_TLG_CO_SALEORDER_M_PK,
                      modelSearch1.P_SLIP_NO,
                      modelSearch1.P_PARTNER,
                      modelSearch1.P_ITEM
                    ]"                   
                    :update_paras="[]"
                    :header="[  
                      {dataField: 'PK',caption: 'so_m_pk', allowEditing: false, visible: false },                       
                      {dataField: 'PLAN_DATE',caption: 'item_pk', allowEditing: false, dataType: 'date', allowMerge: true  }, 
                      {dataField: 'SLIP_NO',caption: this.$t('so_no'), allowEditing: false, allowMerge: true }, 
                      {dataField: 'SO_ITEM_NO',caption: this.$t('so_item_no'), allowEditing: false },  
                      {dataField: 'ITEM_CODE',caption: this.$t('item_code'), allowEditing: false },                                                                         
                      {dataField: 'ITEM_NAME',caption: this.$t('item_name'), allowEditing: false },                                                         
                      {dataField: 'ORD_UOM',caption: this.$t('uom'), allowEditing: false },                      
                      {dataField: 'PLAN_QTY',caption: this.$t('plan_qty'), allowEditing: false, formatFloat: 0 },                     
                      {dataField: 'DESCRIPTION',caption: this.$t('remark'), allowEditing: false },
                     
                    ]"                        
                />               
              </v-col>
            </v-row>                            
          </v-card>
        </v-col>
        <v-col :md="cols_right" class="pa-1">
          <v-card class="pa-1 py-0" outlined tile :height="heightLeft">
            <v-row align="center" justify="space-between" no-gutters class="py-1">
              <v-col md="6" class="px-2 py-1">               
                <BaseInput :label="$t('so_no')" v-model="modelSearch2.P_SO_NO">
                  <template v-slot:append>                            
                    <BaseButton icon_type="find" onlyIcon @onclick="onPopUp('SO')" />
                  </template>
                </BaseInput>    
              </v-col>            
              <v-col md="4" class="px-2 py-1">               
                <BaseInput :label="$t('po_no')" v-model="modelSearch2.P_PO_NO" >                                                 
                <template v-slot:append>                            
                    <BaseButton icon_type="find" onlyIcon @onclick="onPopUp('PO')" />
                  </template>
                </BaseInput>   
              </v-col>                                    
              <v-col md="2" class="px-2 py-1" align="right">
                  <v-row justify="end" class="mr-1">                          
                  <BaseButton icon_type="delete" :btn_text="$t('delete_so')" :disabled="isProcessing" @onclick="onCancelSO"/>                                                                                                
                </v-row> 
              </v-col>
            </v-row>
            <v-row align="center" justify="space-between" no-gutters class="py-1">
              <v-col md="3" class="px-2 py-1">
                <BaseDatePicker :label="$t('detail_order_dt_from')" v-model="modelSearch2.P_FROM_DT" start />       
              </v-col> 
              <v-col md="3" class="px-2 py-1">
                <BaseDatePicker :label="$t('detail_order_dt_to')" v-model="modelSearch2.P_TO_DT" default />       
              </v-col>                          
                         
              <v-col md="4" class="px-2 py-1" align="right">                  
                <BaseInput :label="$t('item')" v-model="modelSearch2.P_ITEM" />      
              </v-col>
              <v-col md="2" class="px-2 py-1" align="right">
                  <v-row justify="end" class="mr-1">                          
                  <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onSearch('grdDetail02')"/>                                                                                                
                </v-row> 
              </v-col>
            </v-row>
            <v-row align="center" justify="space-between" no-gutters class="py-1">
              <v-col md="12" class="py-1">
                <DataGridView
                    column-resizing-mode="widget"
                    ref="grdDetail02"                   
                    sel_procedure="LG_SEL_2010140_2_NOCACHE"
                    upd_procedure="LG_UPD_2010140_2"
                    select_mode="Multiple"
                    :auto_load="false"                  
                    :max_height="heightGrdMapp"  
                     @setDataSource="onAfterLoadGrid('grdDetail02')"                       
                    :filter_paras="[
                        modelSearch2.P_FROM_DT,
                        modelSearch2.P_TO_DT,
                        modelSearch2.P_SO_NO,
                        modelSearch2.P_ITEM,
                        modelSearch2.P_PO_NO,
                      ]"
                    :update_paras="[
                        'PK',
                        'CHK',
                        'SLIP_NO',
                        'ORDER_DT',
                        'ITEM_CODE',
                        'ITEM_NAME',
                        'ORD_UOM',
                        'ORD_QTY',
                        'DESCRIPTION'                       
                    ]"
                    :header="[  
                       {dataField: 'PK',caption: 'pk', allowEditing: false, visible: false }, 
                       {dataField: 'CHK',caption: 'chk',allowEditing: false, visible: false},                            
                       {dataField: 'SLIP_NO',caption: $t('order_no'), allowEditing: false }, 
                       {dataField: 'ORDER_DT',caption: $t('order_date'),allowEditing: false, dataType: 'date'},
                       {dataField: 'ITEM_CODE',caption: $t('item_code'),allowEditing: false},
                       {dataField: 'ITEM_NAME',caption: $t('item_name'),allowEditing: false},
                       {dataField: 'ORD_UOM',caption: $t('uom'), allowEditing: false },  
                       {dataField: 'ORD_QTY',caption: $t('order_qty'),allowEditing: false, formatFloat: 0},                                              
                       {dataField: 'DESCRIPTION',caption: $t('remark'),allowEditing: false}, 
                       
                    ]"                     
                />        
               
              </v-col>
            </v-row>
          </v-card>
        </v-col>
     
    </v-row>
    <alert-dialog ref="alertDialog" />
    <confirm-dialog ref="confirmDialog" @onConfirm="onClickButton('btnAgreeCF')"></confirm-dialog>
    <sodialog ref="refSODialog" @callBackData="callBackData"/>
  </v-container>  
</template> 

<script>
import AlertDialog from '@/components/dialog/AlertDialog'
import ConfirmDialog from '@/components/dialog/ConfirmDialog'
import sodialog from "@/pages/20/10/2010140_POP01"
export default {
  layout: 'default',
  middleware: 'user',

  components: {
    AlertDialog,
    ConfirmDialog,
    sodialog
  },

  data: () => ({
    dataList: {
    lstFactory: [],
    lstPlanType: [],
    lstPlanType2: [],
    lstStorageType: [],
    },

    modelSearch1:
    {
      P_FACTORY: "",
      P_FROM_DT: "",
      P_TO_DT: "",
      P_TLG_CO_SALEORDER_M_PK: "",
      P_SLIP_NO: "",    
      P_PARTNER: "",
      P_ITEM: ""
    },
     modelSearch2:{      
      P_FROM_DT: "",
      P_TO_DT: "",
      P_SO_NO: "",
      P_ITEM: "",
      P_PO_NO: ""
     },
    P_TLG_PRODUCTION_PLAN_PK: "",  
    P_ORDER_DATE: "",
    isShowLeft: true,
    cols_right: 6,
    cols_left: 6,
    txtQty: 0,
    txtRefresh: 0,
    objClick: ""
  }),

   mounted() {
    this.onResize();   
  },

 created() {
   this.dataList.lstPlanType = [{CODE: "ALL", NAME: "All Plan"}, {CODE: "01", NAME: "Actual Plan"}, {CODE:"02", NAME:"Temp Plan"}, ];
   this.dataList.lstPlanType2 = [ {CODE: "01", NAME: "Actual Plan"}, {CODE:"02", NAME:"Temp Plan"}];
   this.onBodyInit();   
   //this.modelSearch1.P_PLAN_TYPE = "ALL";
    /*TODO: */
    //this.SYS_SEL_LIST_COMPANY([this.user.PK]); 
    //this.getListCodes(); 
  },
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    heightGrdUser() { return this.windowHeight * 0.685 },    
    heightGrdMapp() { return this.windowHeight * 0.73 },
    heightLeft() { return this.windowHeight * 0.85  },    
  },

  watch: {
    isShowLeft(val)
    {
      if(val)
      {
        this.cols_right = 6;
        this.cols_left = 6;        
      }
      else
      {
        this.cols_right = 12;
        this.cols_left = 0;   
      }       
    }
    
  },
  methods: {

    onPopUp(obj)
    {
      this.objClick = obj;
      switch(obj)
      {
        case "SO":
        case "PO":
          this.$refs.refSODialog.dialogIsShow = true;
        break;
      }
    },
    callBackData(obj) {        
      if (obj)
        {
          switch(this.objClick)
          {
            case "SO":
              this.modelSearch2.P_SO_NO = obj.SLIP_NO;
            break;
            case "PO":
              this.modelSearch2.P_PO_NO = obj.PO_NO;
            break;
          }
          
        }       
    },

    onClickButton(obj){
      
      if (obj == 'btnAgreeCF')
      {        
        if (this.objClick == "CREATESO")
        {        
          this.onConfirmCreateSO();
        }
        else if(this.objClick == "CANCELSO"){
          this.$refs.grdDetail02.saveData();    
        }               
      }
     },

    onCreateSO()
    {
      if (this.$refs.grdDetail01.getSelectRowsData().length > 0) {      
        this.P_TLG_PRODUCTION_PLAN_PK = "";
          for (let i = 0; i < this.$refs.grdDetail01.getSelectRowsData().length; i++ ) {
            if (this.P_TLG_PRODUCTION_PLAN_PK == "") {
              this.P_TLG_PRODUCTION_PLAN_PK = this.$refs.grdDetail01.getSelectRowsData()[i].PK;
            } else {
              this.P_TLG_PRODUCTION_PLAN_PK = this.P_TLG_PRODUCTION_PLAN_PK + "," + this.$refs.grdDetail01.getSelectRowsData()[i].PK;
            }
          } 
        if(this.P_TLG_PRODUCTION_PLAN_PK != "")         
          {
            this.objClick = "CREATESO";
            this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_to_create_so_with_order_date") + ": " + this.P_ORDER_DATE );           
          }          
      }
      else
      {
        this.showNotification("danger", this.$t("pls_select_detail_first"), "");   
      }      
    },

    async onConfirmCreateSO() {
        const dso = {
          type: "process",
          updpro: "LG_PRO_2010140_1",
          para: [this.P_TLG_PRODUCTION_PLAN_PK,this.P_ORDER_DATE],
        };
        let row = await this._dsoCall(dso, 'update', false);
        if (row) {  
          this.txtRefresh = 1;      
          this.showNotification("success","Information",this.$t("success")); 
          this.onSearch('grdDetail01');         
        }
    },

    onCancelSO()
    {
      if (this.$refs.grdDetail02.getSelectRowsData().length > 0) {      
          for (let i = 0; i < this.$refs.grdDetail02.getSelectRowsData().length; i++ ) {            
            this.$refs.grdDetail02.setCellValue("CHK",'Y',this.$refs.grdDetail02.getSelectRowsData()[i].PK);
          }
          this.objClick = "CANCELSO";
          this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_to_cancel_order") );                               
      }
      else
      {
        this.showNotification("danger", this.$t("pls_select_detail_first"), "");   
      }                
    },


    onShowLeft()    
    { 
      this.isShowLeft = !this.isShowLeft;     
    },

    onCellCickgrdDetail01(e) {
      if (this.$refs.grdDetail01.getSelectRowsData().length > 0) {      
      this.modelSearch2.P_TLG_PRODUCTION_PLAN_PK = "";
          for (let i = 0; i < this.$refs.grdDetail01.getSelectRowsData().length; i++ ) {
            if (this.modelSearch2.P_TLG_PRODUCTION_PLAN_PK == "") {
              this.modelSearch2.P_TLG_PRODUCTION_PLAN_PK = this.$refs.grdDetail01.getSelectRowsData()[i].TLG_CO_SALEORDER_D_PK;
            } else {
              this.modelSearch2.P_TLG_PRODUCTION_PLAN_PK = this.modelSearch2.P_TLG_PRODUCTION_PLAN_PK + "," + this.$refs.grdDetail01.getSelectRowsData()[i].TLG_CO_SALEORDER_D_PK;
            }
          }
      this.onSearch('grdDetail02');
      }
      else
      {
        this.$refs.grdDetail02.Clear();
      }
      
    },
   
 
    onAfterLoadGrid(pos)
    {    
      switch(pos)
      {
          case'grdDetail02':             
          break;
         
      }
    },
   

    //============================================
    onSearch(pos)
    {
      switch(pos)
      {
          case'grdDetail01':
              this.$refs.grdDetail01.loadData() ;
          break;
          case'grdDetail02':
              this.$refs.grdDetail02.loadData() ;
          break;   
        
      }
    },


    async onBodyInit() {
      this.dataList.lstFactory = await this._getFactoryByUsery(this.user.PK, this.user.PR_LEVEL);      
      this.dataList.lstFactory.push({PK: "", TEXT: ""});   
      //this.modelSearch1.P_FACTORY = ''
      
    },
    //============================================
    async SYS_SEL_LIST_COMPANY(_param) {
      const dso = {
        type: "list",
        selpro: "SYS_SEL_LIST_COMPANY",
        para: _param,
      };
      this.lstFactory = await this._dsoCall(dso, "select", false);
      if (this.lstFactory.length > 0) {
        this.lstFactory = this.lstFactory[0]["PK"];
      }    
    },
    async getListCodes() {
      //let lstCommoncode = await this._getCommonCode2( ['CODC0010', 'LGIN0220'],   this.user.TCO_COMPANY_PK  );
      // this.lstPlanType = lstCommoncode[0];
      // this.lstStorageType = lstCommoncode[1];
      
      // this.lstPlanType.unshift({ CODE: "", NAME: "All" });  
      
      // this.onSearch('grdDetail01');
    }

  }
}
</script>
