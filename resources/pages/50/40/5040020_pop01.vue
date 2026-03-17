<!--
vng-201: PQH 
2020-07-06: Dialog for get data current stock
-->
<template>
<div>
  <v-dialog id="stock_outgo" max-width="1300" v-model="dialogIsShow">
      <v-card>
        <v-card-title class="headline primary-gradient white--text py-2">
          <span>{{ $t("stock_outgo") }}</span>
          <v-spacer></v-spacer>
          <v-icon dark @click="dialogIsShow = false">mdi-close-thick</v-icon>
        </v-card-title>
        <v-card-text class="pa-0">
          <v-container >
            <v-row class="pt-1" align="center" justify="space-between" >                            
             <v-col md="2" class="pt-0">
                <BaseDatePicker :label="$t('from_date')" v-model="modelSearch1.P_FROM_DT" start />                    
              </v-col>
              <v-col md="2" class="pt-0">
                <BaseDatePicker :label="$t('date_to')" v-model="modelSearch1.P_TO_DT" default />                    
              </v-col>    
              <v-col md="3" class="pt-0">
                <BaseInput :label="$t('slip_no')" v-model="modelSearch1.P_SLIP_PO"  />           
              </v-col>
              <v-col md="3" class="pt-0">
                <BaseInput :label="$t('item')" v-model="modelSearch1.P_ITEM"  />           
              </v-col>                                                              
              <v-col md="2" class="pt-0" align="right">
                 <v-row justify="end" class="mr-1">                   
                   <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClickButton('btnSearch')"/> 
                   <BaseButton icon_type="select" :btn_text="$t('get_data')" :disabled="false" @onclick="onClickButton('btnGetItemStock')"/>
                 </v-row>
              </v-col>                                                                
            </v-row>  
            <v-row dense align="start" justify="center">
              <v-col cols="12" class="pt-0">
                  <DataGridView
                    column-resizing-mode="widget"
                    ref="grdDetail"                   
                    sel_procedure="LG_SEL_5040020_POP01_1_NOCACHE"
                    upd_procedure=""
                    @setDataSource="onAfterLoad"
                    select_mode="Multiple"                    
                    :auto_load="false"
                    :max_height="limitHeightGrd1"
                   
                    :filter_paras="[                          
                          this.modelSearch1.P_FROM_DT,
                          this.modelSearch1.P_TO_DT,
                          this.modelSearch1.P_SLIP_PO,
                          this.modelSearch1.P_ITEM,
                          this.modelSearch1.P_COMPANY_PK, 
                          this.user.PK
                      ]"                 
                    :update_paras="[ 
                        'TLG_SA_SALEORDER_D_PK'
                      ]"
                  :header="[                                         
                    {dataField: 'SLIP_NO',caption: this.$t('slip_no'), allowEditing: false },                      
                    {dataField: 'OUT_DATE',caption: this.$t('slip_date'), allowEditing: false, dataType:'date' },                     
                    {dataField: 'WH_NAME',caption: this.$t('wh_name'), allowEditing: false },  
                    {dataField: 'LINE_NAME',caption: this.$t('line_name'), allowEditing: false },  
                    {dataField: 'ITEM_CODE',caption: this.$t('item_code'), allowEditing: false },
                    {dataField: 'ITEM_NAME',caption: this.$t('item_name'), allowEditing: false },
                    {dataField: 'UOM',caption: this.$t('uom'), allowEditing: false },
                    {dataField: 'OUT_QTY',caption: this.$t('out_qty'), allowEditing: false, formatFloat: 0 },
                    {dataField: 'REF_QTY',caption: this.$t('ref_qty'), allowEditing: true,  formatFloat: 0, visible: this.cwCommonParam.SHOW_REF_QTY == 'Y' },  
                    {dataField: 'REF_UOM',caption: this.$t('ref_uom'), allowEditing: false,  visible: this.cwCommonParam.SHOW_REF_QTY == 'Y'  }, 
                    {dataField: 'REF_QTY_2',caption: this.$t('ref_qty_2'), allowEditing: true,  formatFloat: 0, visible: this.cwCommonParam.SHOW_REF_QTY_2 == 'Y'  },  
                    {dataField: 'REF_UOM_2',caption: this.$t('ref_uom_2'), allowEditing: false, visible: this.cwCommonParam.SHOW_REF_QTY_2 == 'Y' },  

                    {dataField: 'UNIT_PRICE',caption: this.$t('u_price'), allowEditing: true, formatFloat: 2},  
                    {dataField: 'ITEM_AMOUNT',caption: this.$t('item_amt'), allowEditing: true, formatFloat: 2  }, 
                    {dataField: 'LOT_NO',caption: this.$t('lot_no'), allowEditing: true },                    
                    {dataField: 'PO_NO',caption: this.$t('po_no'), allowEditing: false },
                    {dataField: 'GRADE',caption: this.$t('grade'), allowEditing: false },  

                    {dataField: 'OUT_D_PK',caption: 'OUT_D_PK', allowEditing: false, visible: false },    
                    {dataField: 'LINE_PK',caption: 'LINE_PK', allowEditing: false, visible: false },    
                    {dataField: 'TLG_SA_SALEORDER_M_PK',caption: 'TLG_SA_SALEORDER_M_PK', allowEditing: false, visible: false },    
                    {dataField: 'WH_PK',caption: 'WH_PK', allowEditing: false, visible: false },    
                    {dataField: 'ITEM_PK',caption: 'ITEM_PK', allowEditing: false, visible: false },                                                                              
                  ]"                        
                  />
                </v-col>                        
            </v-row>
          </v-container>
        </v-card-text>
      </v-card>
    </v-dialog>
    
      <alert-dialog ref="alertDialog"></alert-dialog>
    </div>
</template>

<script>
import CellGridTextField from '@/components/table/CellGridTextField'
import AlertDialog from '@/components/dialog/AlertDialog'
export default {
  name: 'free-item-dialog',
  components: { CellGridTextField, AlertDialog},
  data: () => ({
    dialogIsShow: false,
    dataList: {lstWH: []},
    lstSelectData: [], 
    modelSearch1:{      
      P_COMPANY_PK: "",
      P_FROM_DT: "",
      P_TO_DT: "",
      P_SLIP_PO: "",
      P_ITEM: ""
    },
    
    arrRowSelectedSOSlip: {},
  }),
  watch: {
    dialogIsShow(val) {
      if(val === false) {
        this.$refs.grdDetail.Clear();      
      }else{    
       //this.getWH();
      }
    },
  },
  mounted(){
    
  },
  computed: {
    user() { return this.$store.getters["auth/user"] },
    limitHeightGrd1() { return 500 },  
    cwCommonParam() {
      return {...this.$store.getters["auth/cwCommonParam"]}
    }
  },
  created() { 
   
  },
  methods: {
    async getWH()
    {
      this.dataList.lstWH = await this._getWarehouseLG("",this.user.PK,"FROM_WH","",this.modelSearch1.P_COMPANY_PK);
      this.dataList.lstWH.unshift({PK: "", TEXT: ''}); 
    },
    onAfterLoad()
    {

    },
    onClickButton(obj){
      switch(obj){
        case 'btnSearch':
          this.$refs.grdDetail.loadData();         
          break;      
        case 'btnGetItemStock':
          let l_wh_pk = "";
          let l_line_pk = "";          
          let l_comma = "";
          let arrRowSelected = this.$refs.grdDetail.getSelectRowsData();
          for(let i = 0; i < this.$refs.grdDetail.getSelectRowsData().length; i++) 
          {
            if ( i == 0 )
            {
              l_wh_pk = this.$refs.grdDetail.getSelectRowsData()[i].WH_PK;
              l_line_pk = this.$refs.grdDetail.getSelectRowsData()[i].LINE_PK;              
            }	
            if ( i > 0 )
            {
              if (l_wh_pk != this.$refs.grdDetail.getSelectRowsData()[i].WH_PK || l_line_pk != this.$refs.grdDetail.getSelectRowsData()[i].LINE_PK)
              {
                this.$refs.alertDialog.showAlert("error", "Error Occurs", this.$t("same_line_and_warehouse_is_require"));
                return;
              }
            }	
                     
          }
          
          this.callBackData(this.$refs.grdDetail.getSelectRowsData());

          break;
      }
    },
        
    callBackData(_data) {
      this.$emit("callBackData", _data);
      
      this.dialogIsShow = false;
      //this.dataGrid1 = [];
      //this.dataGrid2 = [];
    },

  }
}
</script>
