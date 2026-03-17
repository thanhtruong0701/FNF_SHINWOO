<template>
  <v-container fluid class="px-0 pt-0">    
    <v-row align="center" justify="space-between" no-gutters  v-show="true" >
       <v-col :md="cols_left" class="pa-1 py-0" v-show="this.isShowLeft">
          <v-card class="pa-1 py-0" outlined tile :height="heightLeft" >
            <v-row align="center" justify="space-between" no-gutters class="py-1">                
                <v-col md="3" class="px-2 py-1">
                  <BaseDatePicker :label="$t('order_date_from')" v-model="modelSearch1.P_ORD_DATE_FR" start />                  
                </v-col>
                <v-col md="3" class="px-2 py-1">
                  <BaseDatePicker :label="$t('order_date_to')" v-model="modelSearch1.P_ORD_DATE_TO" default />                   
                </v-col>
                <v-col md="3" class="px-2 py-1" align="right">
                  <BaseSelect
                        :label="$t('order_type')"
                        v-model="modelSearch1.P_ORD_TYPE"
                        :lstData="dataList.lstOrdType"
                        item-text="NAME"
                        item-value="CODE"
                    />     
                </v-col> 
                <v-col md="3" class="px-2 py-1" align="right">
                  <v-row justify="end" class="mr-1">          
                    <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onSearch('grdDetail01')"/>
                  </v-row>   
                </v-col>                                    
            </v-row>
            <v-row align="center" justify="space-between" no-gutters class="py-1">
              <v-col md="3" class="px-2 py-1">
                  <BaseDatePicker :label="$t('etd_date_from')" v-model="modelSearch1.P_ETD_DATE_FR" start />                  
              </v-col>
              <v-col md="3" class="px-2 py-1">
                <BaseDatePicker :label="$t('etd_date_to')" v-model="modelSearch1.P_ETD_DATE_TO" default />                   
              </v-col>
              <v-col md="3" class="px-2 py-1" align="right">
                  <BaseSelect
                        :label="$t('so_balance')"
                        v-model="modelSearch1.P_SO_BAL"
                        :lstData="dataList.lstSOBal"
                        item-text="NAME"
                        item-value="CODE"
                    />     
              </v-col> 
              <v-col md="3" class="px-2 py-1" align="right">                 
              </v-col>   
            </v-row>  
            <v-row align="center" justify="space-between" no-gutters class="py-1">
              <v-col md="6" class="px-2 py-1">               
                  <BaseInput :label="$t('custoomer')" v-model="modelSearch1.P_PARTNER" />                                                 
              </v-col>            
              <v-col md="3" class="px-2 py-1">               
                  <BaseInput :label="$t('po_no')" v-model="modelSearch1.P_PO_NO" />                                                 
              </v-col>
              <v-col md="3" class="px-2 py-1" align="right"> 
                 <v-row justify="end" class="mr-1">          
                    <BaseButton :icon_type="isColHidden01 ? 'eye_off' : 'eye_on'" :btn_text="isColHidden01 ? $t('hidden_cols') : $t('show_cols')" :disabled="isProcessing" @onclick="isColHidden01 = !isColHidden01; $refs.grdDetail01.reRender(); "/>
                  </v-row>                   
              </v-col> 
            </v-row>         
            <v-row align="center" justify="space-between" no-gutters class="py-1">
              <v-col md="12" class="py-1">
                <DataGridView
                    column-resizing-mode="widget"
                    ref="grdDetail01"                   
                    sel_procedure="LG_SEL_2010150_1_NOCACHE"
                    upd_procedure=""
                    select_mode="Single"
                    :auto_load="false"                  
                    :max_height="heightGrd01"                         
                    @cellClick="onCellCickgrdDetail01"

                    :filter_paras="[
                      modelSearch1.P_ORD_DATE_FR,
                      modelSearch1.P_ORD_DATE_TO,
                      modelSearch1.P_ETD_DATE_FR,
                      modelSearch1.P_ETD_DATE_TO,
                      modelSearch1.P_ORD_TYPE,
                      modelSearch1.P_SO_BAL,
                      modelSearch1.P_PARTNER,
                      modelSearch1.P_PO_NO                      
                    ]"                   
                    :update_paras="[]"
                    :header="[  
                      {dataField: 'PARTNER_ID',caption: this.$t('partner_id'), allowEditing: false, visible: isColHidden01, allowMerge: true },  
                      {dataField: 'PARTNER_NAME',caption: this.$t('partner_name'), allowEditing: false, allowMerge: true },   
                      {dataField: 'ORDER_DT',caption: this.$t('order_date'), allowEditing: false, dataType: 'date', allowMerge: true },                    
                      {dataField: 'ETD',caption: this.$t('etd'), allowEditing: false, dataType: 'date', visible: isColHidden01, allowMerge: true },                    
                      {dataField: 'PO_NO',caption: this.$t('po_no'), allowEditing: false, allowMerge: true }, 
                      {dataField: 'ITEM_CODE',caption: this.$t('item_code'), allowEditing: false },                                                           
                      {dataField: 'ITEM_NAME',caption: this.$t('item_name'), allowEditing: false, visible: isColHidden01 },
                      {dataField: 'UOM',caption: this.$t('uom'), allowEditing: false, visible: isColHidden01 },    
                                                                             
                      {dataField: 'ORD_QTY',caption: this.$t('order_qty'), allowEditing: false, formatFloat: 0 },
                      {dataField: 'TOTAL_AMOUNT',caption: this.$t('total_amount'), allowEditing: false, formatFloat: 2, visible: isColHidden01 },
                      {dataField: 'DELI_QTY',caption: this.$t('deli_qty'), allowEditing: false, formatFloat: 0 },
                      {dataField: 'BAL_QTY',caption: this.$t('balance_qty'), allowEditing: false, formatFloat: 0 },

                      {dataField: 'ITEM_PK',caption: 'so_d_pk', allowEditing: false, visible: false }, 
                      {dataField: 'TLG_SA_SALEORDER_D_PK',caption: 'item_pk', allowEditing: false, visible: false },                       
                      {dataField: 'TLG_SA_SALEORDER_M_PK',caption: 'item_pk', allowEditing: false, visible: false },                       
                      {dataField: 'TCO_COMPANY_PK',caption: 'item_pk', allowEditing: false, visible: false },                                                                               
                    ]"                        
                />               
              </v-col>
            </v-row>                  
          </v-card>
        </v-col>
        <v-col :md="cols_right" class="pa-1">
          <v-card class="pa-1 py-0" outlined tile :height="heightLeft">
            <v-row align="center" justify="space-between" no-gutters class="py-1">
              <v-col md="2" class="px-2 py-1">
                <v-btn class="ma-1" icon tile color="success" @click="onShowLeft" :disabled="isProcessing" >
                  <v-icon>{{ this.isShowLeft == true ? 'mdi-arrow-left-thick' : 'mdi-arrow-right-thick' }} </v-icon>
                </v-btn>              
              </v-col> 
              <v-col md="2" class="px-2 py-1">
                  
              </v-col>

              <v-col md="8" class="px-2 py-1" align="right">
                  <v-row justify="end" class="mr-1">          
                  <BaseButton icon_type="confirm" :btn_text="$t('book_from_common')" :disabled="isProcessing" @onclick="onSave"/>
                  <BaseButton icon_type="confirm" :btn_text="$t('book_from_po')" :disabled="isProcessing" @onclick="onDelete"/>                 
                  <BaseButton icon_type="confirm" :btn_text="$t('make_deli_req')" :disabled="isProcessing" @onclick="onSave"/> 
                  <BaseButton icon_type="confirm" :btn_text="$t('view_req_slip')" :disabled="isProcessing" @onclick="onApprove"/>                                                                              
                </v-row> 
              </v-col>
            </v-row>
           
            <v-row align="center" justify="space-between" no-gutters class="py-1">
              <v-col md="12" class="py-1">
                <DataGridView
                    column-resizing-mode="widget"
                    ref="grdDetail02"                   
                    sel_procedure="LG_SEL_2010150_2_NOCACHE"
                    upd_procedure="LG_UPD_2010150_2"
                    select_mode="Multiple"
                    :auto_load="false"                  
                    :max_height="heightGrd02"  
                    @cellClick="onCellCickgrdDetail02"                    
                    :filter_paras="[modelSearch2.P_PO_NO, modelSearch2.P_TLG_IT_ITEM_PK, modelSearch2.P_TLG_SA_SALEORDER_D_PK ]"                   
                    :update_paras="[
                        'ITEM_CODE',
                        'PLAN_DATE',
                        'PLAN_QTY',
                        'TLG_IT_ITEM_PK',
                        'TLG_GD_PLAN_M_PK',
                        'TLG_CO_SALEORDER_D_PK',
                        'PK',
                        'STATUS',
                        'SO_ITEM_NO',
                        'SLIP_NO',
                        'WORK_PLAN_DATE'                        
                    ]"
                    :header="[
                       {dataField: 'CHK',caption: 'chk',allowEditing: false, visible:false}, 
                       {dataField: 'CUST_ITEM_NM',caption: $t('cust_item_name'),allowEditing: false, visible:false}, 
                       {dataField: 'ORD_QTY',caption: $t('ord_qty'),allowEditing: false, formatFloat: 0},
                       {dataField: 'PO_STOCK',caption: $t('po_stock'),allowEditing: false, formatFloat: 0},
                       {dataField: 'BOOKED_QTY',caption: $t('booked_qty'),allowEditing: false, formatFloat: 0},
                       {dataField: 'COMMON_STOCK',caption: $t('common_stock'),allowEditing: false, formatFloat: 0},
                       {dataField: 'PACKING',caption: $t('packing_qty'),allowEditing: false, formatFloat: 0},
                       {dataField: 'OTHER_PO_STOCK',caption: $t('other_po_stock'),allowEditing: false, formatFloat: 0},
                       {dataField: 'PROD_INCOME',caption: $t('prod_income'),allowEditing: false, formatFloat: 0},
                       {dataField: 'REQ_AVA',caption: $t('req_available'),allowEditing: false, formatFloat: 0},
                       {dataField: 'DELI_REQ',caption: $t('deli_req'),allowEditing: false, formatFloat: 0},
                       {dataField: 'PREPARE_DELI',caption: $t('prepare_deli'),allowEditing: false, formatFloat: 0},
                       {dataField: 'DELIVERIED',caption: $t('deliveried'),allowEditing: false, formatFloat: 0},
                       {dataField: 'RETURNED',caption: $t('returned'),allowEditing: false, formatFloat: 0},
                       {dataField: 'DELI_BAL',caption: $t('deli_bal'),allowEditing: false, formatFloat: 0},
                       {dataField: 'STOCK_BAL',caption: $t('stock_bal'),allowEditing: false, formatFloat: 0},

                       {dataField: 'PO_NO',caption: '_po_no',allowEditing: false, visible:false}, 
                       {dataField: 'TLG_IT_ITEM_PK',caption: '_item_pk',allowEditing: false, visible:false},
                       {dataField: 'TLG_SA_SALEORDER_D_PK',caption: '_sa_saleorder_d_pk',allowEditing: false, visible:false},
                       {dataField: 'TLG_SA_SALEORDER_M_PK',caption: '_sa_saleorder_m_pk',allowEditing: false, visible:false},
                       {dataField: 'SEQ',caption: '_seq',allowEditing: false, visible:false},
                       {dataField: 'TLG_GD_REQ_M_PK',caption: '_req_m_pk',allowEditing: false, visible:false},                                           
                    ]"                     
                />                       
              </v-col>
            </v-row>

            <v-row align="center" justify="space-between" no-gutters class="py-1">             
              <v-col md="12" class="px-2 py-1" align="right">
                  <v-row justify="end" class="mr-1">                           
                  <BaseButton icon_type="delete" :btn_text="$t('delete_slip')" :disabled="isDesabled03" v-show="isShow03" @onclick="onDelete"/>                                   
                </v-row> 
              </v-col>
            </v-row>
           
            <v-row align="center" justify="space-between" no-gutters class="py-1">
              <v-col md="12" class="py-1">
                <DataGridView
                    column-resizing-mode="widget"
                    ref="grdDetail03"                   
                    sel_procedure="LG_SEL_2010150_3_NOCACHE"
                    upd_procedure="LG_UPD_2010150_3"
                    :select_mode="MultipleHideBox"
                    :auto_load="false"                  
                    :max_height="heightGrd03"                   
                    :filter_paras="[modelSearch3.P_PO_NO, modelSearch3.P_TLG_IT_ITEM_PK, modelSearch3.P_TLG_SA_SALEORDER_D_PK, modelSearch3.P_DATA_TYPE ]"                   
                    :update_paras="[
                        'ITEM_CODE',
                        'PLAN_DATE',
                        'PLAN_QTY',
                        'TLG_IT_ITEM_PK',
                        'TLG_GD_PLAN_M_PK',
                        'TLG_CO_SALEORDER_D_PK',
                        'PK',
                        'STATUS',
                        'SO_ITEM_NO',
                        'SLIP_NO',
                        'WORK_PLAN_DATE'                        
                    ]"                   
                    :header="[
                       {dataField: 'SLIP_NO',caption: $t('slip_no'),allowEditing: false}, 
                       {dataField: 'CHK',caption: $t('check'),allowEditing: true, dataType: 'checkBok', visible: isColHidden03},
                       {dataField: 'SLIP_DATE',caption: $t('slip_date'),allowEditing: false, dataType: 'date', visible: isColHidden03},
                       {dataField: 'WH',caption: $t('warehouse'),allowEditing: false},
                       {dataField: 'LOC',caption: $t('location'),allowEditing: false},
                       {dataField: 'PO_NO',caption: $t('po_no'),allowEditing: false},
                       {dataField: 'GRADE',caption: $t('grade'),allowEditing: false, visible: false},
                       {dataField: 'LOT_NO',caption: $t('lot_no'),allowEditing: false},
                       {dataField: 'BARCODE',caption: $t('barcode'),allowEditing: false, visible: false},
                       {dataField: 'QTY',caption: $t('qty'),allowEditing: false, formatFloat: 0},

                       {dataField: 'REF_WH',caption: $t('ref_wh'),allowEditing: false, visible: false},
                       {dataField: 'LOC_NAME',caption: $t('ref_loc'),allowEditing: false, visible: false},
                       {dataField: 'OUT_PO_NO',caption: $t('ref_po_no'),allowEditing: false, visible: isColHidden03},
                       {dataField: 'CRT_BY',caption: $t('create_by'),allowEditing: false, visible: isColHidden03},
                       {dataField: 'CREATE_DT',caption: $t('create_date'),allowEditing: false, visible: isColHidden03},
                       {dataField: 'DATA_TYPE',caption: $t('data_type'),allowEditing: false, visible: false},
                       {dataField: 'SEQ',caption: $t('seq'),allowEditing: false, visible: false},
                       {dataField: 'MASTER_PK',caption: '_master_pk',allowEditing: false, visible: false}                                                                 
                    ]"                     
                />                       
              </v-col>
            </v-row>  
          </v-card>
        </v-col>
     
    </v-row>
    <alert-dialog ref="alertDialog" />
    <confirm-dialog ref="confirmDialog" @onConfirm="onClickButton('btnAgreeCF')"></confirm-dialog>
  </v-container>  
</template> 

<script>

import AlertDialog from '@/components/dialog/AlertDialog'
import ConfirmDialog from '@/components/dialog/ConfirmDialog'

export default {
  layout: 'default',
  middleware: 'user',

  components: {
    AlertDialog,
    ConfirmDialog
  },

  data: () => ({
    isColHidden01: false,
    isColHidden03: true,
    isDesabled03: true,
    isShow03: false,

    dataList: {
    lstOrdType: [],  
    lstSOBal: [],
    },

    modelSearch1:
    {
      P_ORD_DATE_FR: "",
      P_ORD_DATE_TO: "",
      P_ETD_DATE_FR: "",
      P_ETD_DATE_TO: "",
      P_ORD_TYPE: "",
      P_SO_BAL: "",
      P_PARTNER: "",
      P_PO_NO: ""      
    },

    modelSearch2:{
      P_PO_NO: "",
      P_TLG_IT_ITEM_PK: "",
      P_TLG_SA_SALEORDER_D_PK: "",
     },
    modelSearch3:{
      P_PO_NO: "",
      P_TLG_IT_ITEM_PK: "",
      P_TLG_SA_SALEORDER_D_PK: "",
      P_DATA_TYPE: ""
     }, 

    P_TLG_PRODUCTION_PLAN_PK: "",
    isShowLeft: true,
    cols_right: 7,
    cols_left: 5,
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
    heightGrd01() { return this.windowHeight * 0.685 },    
    heightGrd02() { return this.windowHeight * 0.25 },
    heightGrd03() { return this.isShow03 ? this.windowHeight * 0.45 : this.windowHeight * 0.48 },
    heightLeft() { return this.windowHeight * 0.85  },    
  },

  watch: {
    isShowLeft(val)
    {
      if(val)
      {
        this.cols_right = 7;
        this.cols_left = 5;        
      }
      else
      {
        this.cols_right = 12;
        this.cols_left = 0;   
      }       
    }
    
  },
  methods: {

    callBackData(obj) {        
    if (obj == 1)
        {
          this.$refs.grdDetail01.loadData();
        }       
    },

    onPopGenerate()
    {
      this.$refs.refGenerateDialog.dialogIsShow = true;
    },

    onShowLeft()    
    { 
      this.isShowLeft = !this.isShowLeft;     
    },

    onCellCickgrdDetail01(e) {
      this.modelSearch2.P_PO_NO = e.data.PO_NO;
      this.modelSearch2.P_TLG_IT_ITEM_PK = e.data.ITEM_PK;
      this.modelSearch2.P_TLG_SA_SALEORDER_D_PK = e.data.TLG_SA_SALEORDER_D_PK;
      this.onSearch('grdDetail02');     
    },
    onCellCickgrdDetail02(e) {
      let flag = 0;
      this.modelSearch3.P_PO_NO = e.data.PO_NO;
      this.modelSearch3.P_TLG_IT_ITEM_PK = e.data.TLG_IT_ITEM_PK;
      this.modelSearch3.P_TLG_SA_SALEORDER_D_PK = e.data.TLG_SA_SALEORDER_D_PK;
      this.modelSearch3.P_DATA_TYPE = e.column.dataField;

      switch(this.modelSearch3.P_DATA_TYPE)
      {
        case 'PO_STOCK':
        case 'BOOKED_QTY':
        case 'COMMON_STOCK':
        case 'OTHER_PO_STOCK':
        case 'PROD_INCOME': 
        case 'DELI_REQ':
        case 'PREPARE_DELI':
        case 'DELIVERIED':     
        case 'RETURNED':    
          flag=1;
        break; 
      }

      if(this.modelSearch3.P_DATA_TYPE == "BOOKED_QTY" || this.modelSearch3.P_DATA_TYPE == "DELI_REQ" || this.modelSearch3.P_DATA_TYPE == "PROD_INCOME" || this.modelSearch3.P_DATA_TYPE == "PREPARE_DELI" || this.modelSearch3.P_DATA_TYPE == "DELIVERIED" || this.modelSearch3.P_DATA_TYPE == "RETURNED")
      {
        this.isShow03 = true;
        this.isColHidden03 = true;
        this.$refs.grdDetail03.reRender();
        if(this.modelSearch3.P_DATA_TYPE == "BOOKED_QTY" || this.modelSearch3.P_DATA_TYPE == "DELI_REQ")
        {          
          this.isDesabled03 = false;
        }
        else
        {
          this.isDesabled03 = true;
        }

      }
      else
      {
        this.isShow03 = false;
        this.isColHidden03 = false;
        this.$refs.grdDetail03.reRender();
      }

      if (flag == 1)
      {
        this.onSearch('grdDetail03');     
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
          case'grdDetail03':
              this.$refs.grdDetail03.loadData() ;
          break;
        
      }
    },
 
    //============================================
    
    onDelete()
    {
      this.$refs.grdDetail02.deleteRows();              
    },
    //==================================================
    onUnDelete()
    {

        this.$refs.grdDetail02.unDeleteRows();    
    },
    //===============================================
    onSave()
    {
      this.$refs.grdDetail02.saveData();    
    },  

    async onBodyInit() {
      // this.dataList.lstFactory = await this._getFactoryByUsery(this.user.PK, this.user.PR_LEVEL);      
      // this.dataList.lstFactory.push({PK: "", TEXT: ""}); 
      this.dataList.lstSOBal = [{CODE: "", NAME: this.$t('all')},{CODE: "Y", NAME: this.$t('yes')}, {CODE: "N", NAME: this.$t('no')}];  
      this.getListCodes();
      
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
      let lstCommoncode = await this._getCommonCode2( ['LGSA1020'],   this.user.TCO_COMPANY_PK  );
      this.dataList.lstOrdType = lstCommoncode[0];      
      this.dataList.lstOrdType.unshift({ CODE: "", NAME: "" });  
    },

    onClickButton(obj){
      
      if (obj == 'btnAgreeCF')
      {        
        if (this.objClick == "APPROVE")
        {
        
          this.onProcess('APPROVE');
        }
        else if (this.objClick == "CANCEL")
        {
          this.onProcess('CANCEL');
        }
        
      }
     },

    async onProcess(p_action) {
      if (p_action == 'APPROVE')
      {
        const dso = {
          type: "process",
          updpro: "LG_PRO_2010150_APPROVE",
          para: [this.P_TLG_PRODUCTION_PLAN_PK],
        };
        let row = await this._dsoCall(dso, 'update', false);
        if (row) {  
          this.txtRefresh = 1;      
          this.showNotification("success","Information",this.$t("success"));
          this.onCellCickgrdDetail01(null);
        }
      }
      else if (p_action == 'CANCEL')
      {
        const dso = {
          type: "process",
          updpro: "LG_PRO_2010150_CANCEL",
          para: [this.P_TLG_PRODUCTION_PLAN_PK],
        };
        let row = await this._dsoCall(dso, 'update', false);
        if (row) {  
          this.txtRefresh = 1;      
          this.showNotification("success","Information",this.$t("success"));
          this.onCellCickgrdDetail01(null);
        }
      }
    },

    onApprove() {
      if (this.$refs.grdDetail02.getSelectRowsData().length > 0) {      
          this.P_TLG_PRODUCTION_PLAN_PK = "";
          for (let i = 0; i < this.$refs.grdDetail02.getSelectRowsData().length; i++ ) {           
              if (this.P_TLG_PRODUCTION_PLAN_PK == "") {
                this.P_TLG_PRODUCTION_PLAN_PK = this.$refs.grdDetail02.getSelectRowsData()[i].PK;
              } else {
                this.P_TLG_PRODUCTION_PLAN_PK = this.P_TLG_PRODUCTION_PLAN_PK + "," + this.$refs.grdDetail02.getSelectRowsData()[i].PK;
              }        
          }  

          if(this.P_TLG_PRODUCTION_PLAN_PK!="")         
          {
            this.objClick = "APPROVE";
            this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_to_approve"));                
          }    
      }
      else
      {
        
        this.showNotification("danger", this.$t("pls_select_detail_first"), "");        
      }      
    },  

    onCancel() {
      if (this.$refs.grdDetail02.getSelectRowsData().length > 0) {      
          this.P_TLG_PRODUCTION_PLAN_PK = "";
          for (let i = 0; i < this.$refs.grdDetail02.getSelectRowsData().length; i++ ) {           
              if (this.P_TLG_PRODUCTION_PLAN_PK == "") {
                this.P_TLG_PRODUCTION_PLAN_PK = this.$refs.grdDetail02.getSelectRowsData()[i].PK;
              } else {
                this.P_TLG_PRODUCTION_PLAN_PK = this.P_TLG_PRODUCTION_PLAN_PK + "," + this.$refs.grdDetail02.getSelectRowsData()[i].PK;
              }                   
          }  

          if(this.P_TLG_PRODUCTION_PLAN_PK!="")         
          {
            this.objClick = "CANCEL";
            this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_to_cancel"));                
          }    
      }
      else
      {
        this.showNotification("danger", this.$t("pls_select_detail_first"), "");        
      }      
    },

  }
}
</script>
