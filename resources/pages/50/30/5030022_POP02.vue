<template>
<v-dialog id="get_po_service" max-width="1300" v-model="dialogIsShow">
      <v-card>
        <v-card-title class="headline primary-gradient white--text py-2">
          <span>{{ $t("get_po_service") }}</span>
          <v-spacer></v-spacer>
          <v-icon dark @click="dialogIsShow = false">mdi-close-thick</v-icon>
        </v-card-title>
        <v-card-text class="pa-0">
          <v-container fluid v-resize="onResize">

            <v-row no-gutters>
              <v-col md="12" fluid class="pa-1">
                <v-card class="pa-1" outlined tile>
                  <v-row class="pt-1" dense >                    
                    <v-col md="2">
                      <BaseDatePicker start v-model="modelSearch.P_FROM_DT" :label="$t('pr_from_date')" ></BaseDatePicker>                  
                    </v-col>               
                    <v-col md="2">
                      <BaseDatePicker default v-model="modelSearch.P_TO_DT" :label="$t('pr_to_date')" ></BaseDatePicker>                   
                    </v-col>                                     
                    <v-col md="2">
                      <BaseInput :label="$t('po_no')" v-model="modelSearch.P_SEARCH_NO" />              
                    </v-col>                                
                    <v-col md="1" >              
                      <BaseCheckbox :label="$t('balance_yn')" v-model="modelSearch.P_BALANCE_YN" true-value="Y" false-value="N"/>     
                    </v-col>
                    <v-col md="2" style="text-align:center">
                      <i style="color:red; "> {{this.modelSearch.ITEMS }} {{$t('records')}}</i>
                    </v-col>
                    <v-col md="3">
                      <v-row justify="end" class="mr-1">
                        <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="onClickButton('btnSearch')" :disabled="isProcessing" />
                        <BaseButton icon_type="select" :btn_text="$t('get_item')" :disabled="false" @onclick="onClickButton('btnGetItem')"/> 
                      </v-row>                    
                    </v-col>
                  </v-row>
                  <v-row align="center" justify="space-between" no-gutters >
                    <v-col md="12" class="pa-1">
                      <DataGridView
                            column-resizing-mode="widget"
                            ref="grdDetail"                   
                            sel_procedure="LG_SEL_5030022_POP02_NOCACHE"
                            upd_procedure=""
                            select_mode="Multiple"
                            :auto_load="false"
                            :max_height="heightGridDetail"                                   
                            @setDataSource="setDataSource1"
                    
                            :filter_paras="[
                            this.modelSearch.P_TLG_ST_INCOME_M_PK,
                            this.modelSearch.P_FROM_DT, 
                            this.modelSearch.P_TO_DT,                             
                            this.modelSearch.P_SEARCH_NO, 
                            this.modelSearch.P_BALANCE_YN                           
                            ]"
                            :update_paras="[
                                'PK'                     
                            ]"
                          :header="[       
                            {dataField: 'PK',caption: this.$t('pk'), allowEditing: false, visible: false }, 
                            {dataField: 'TLG_ST_INCOME_M_PK',caption: 'TLG_ST_INCOME_M_PK', allowEditing: false, visible: false }, 
                            {dataField: 'TLG_IT_ITEM_PK',caption: 'TLG_IT_ITEM_PK', allowEditing: false, visible: false },                            
                            {dataField: 'PO_DATE',caption: this.$t('po_date'), allowEditing: false, dataType: 'date' },      
                            {dataField: 'PO_NO',caption: this.$t('po_no'), allowEditing: false},      
                            {dataField: 'REF_NO',caption: this.$t('ref_no'), allowEditing: false},      
                            {dataField: 'SEQ_NUM',caption: this.$t('seq'), allowEditing: false}, 
                            {dataField: 'REF_NO',caption: this.$t('ref_no'), allowEditing: false},                            
                            {dataField: 'ITEM_CODE',caption: this.$t('item_code'), allowEditing: false },  
                            {dataField: 'ITEM_NAME',caption: this.$t('item_name'), allowEditing: false },  
                            {dataField: 'CUST_ITEM_NM',caption: this.$t('cust_item'), allowEditing: false, visible: false },

                            {dataField: 'QTY',caption: this.$t('po_qty'), allowEditing: false, formatFloat: 0 },    
                            {dataField: 'UOM',caption: this.$t('uom'), allowEditing: false},  
                            {dataField: 'UNIT_PRICE',caption: this.$t('u_price'), allowEditing: false, formatFloat: 4 },                                                                                                   
                            {dataField: 'ITEM_AMOUNT',caption: this.$t('item_amt'), allowEditing: false, formatFloat: 2 },
                            {dataField: 'QTY2',caption: this.$t('stock_in_qty'), allowEditing: false, formatFloat: 0 },        
                            {dataField: 'BAL_QTY',caption: this.$t('balance_qty'), allowEditing: false, formatFloat: 0 }, 

                          ]"           
                      />             
                    </v-col>
                  </v-row>
                </v-card>
              </v-col>
            </v-row>
            <alert-dialog ref="alertDialog" />              
          </v-container>
         </v-card-text>
      </v-card>
    </v-dialog>  
</template>
<script>

import AlertDialog from '@/components/dialog/AlertDialog';

export default {
  
  layout: 'default',
  middleware: 'user',
  
  components: {   
    'alert-dialog': AlertDialog,
    },

  data: () => ({   
    dialogIsShow: false,
    modelSearch: { P_TLG_ST_INCOME_M_PK: "", P_FROM_DT: "", P_TO_DT: "", P_SEARCH_NO: "", P_BALANCE_YN: "Y", ITEMS: 0},
        

    dataList: { lstCompany: []},

    isShowGDDialog: false,
    MasterPK: "",

  }),
   created() {
      this.onBodyInit();
   },

  mounted() {   

  },
  watch: { 
    dialogIsShow(val)
    {
      if (val)
      {

      }
      else
      {
        this.$refs.grdDetail.Clear();
      }
    }
  },

  computed: {
    user() { return this.$store.getters["auth/user"] },   
    heightGridDetail() { return (this.windowHeight-90) * 0.6},    
  },

  methods: { 
    async onBodyInit() {
      
    },
    setDataSource1(e) {      
      this.modelSearch.ITEMS = Number(this.$refs.grdDetail.getDataSource().length);
    },
    
    onClickButton(obj){
      switch(obj){
        case 'btnSearch':
          this.$refs.grdDetail.loadData();
          break;
        // case 'btnSelectItem':
        //    this.onAddGrd1();
        //   break;
        case 'btnGetItem':
          this.callBackData(this.$refs.grdDetail.getSelectRowsData());
          break;
        // case 'btnRemoveItem':
        //   this.$refs.grdFreeItemSelect.deleteRows();
        //   break;
      }
    },

     onAddGrd1(){  
      // let arrRowSelected =  this.$refs.grdDetail.getSelectRowsData();
      // var arrRowFreeItem = this.$refs.grdFreeItemSelect.getDataSource();
      // for(let i = 0; i < arrRowSelected.length; i++){ 
      //     let p_status = "I";
      //     arrRowFreeItem.forEach((row) => {
      //       if (arrRowSelected[i].TLG_PO_PR_D_PK == row.TLG_PO_PR_D_PK) {
      //         p_status = "U";              
      //       }
      //     });
      //     if (p_status == "I")
      //     {
      //       let rowData = arrRowSelected[i];                      
      //       this.$refs.grdFreeItemSelect.addRowStruct(rowData);   
      //     }               
      // } 
             
    },
    
    onRowDblClickGrd2(_event){
      this.$refs.grdFreeItemSelect.deleteRows();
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
