<template>
<v-dialog id="get_pr" max-width="1300" v-model="dialogIsShow">
      <v-card>
        <v-card-title class="headline primary-gradient white--text py-2">
          <span>{{ $t("get_pr") }}</span>
          <v-spacer></v-spacer>
          <v-icon dark @click="dialogIsShow = false">mdi-close-thick</v-icon>
        </v-card-title>
        <v-card-text class="pa-0">
          <v-container fluid v-resize="onResize">

            <v-row no-gutters>
              <v-col md="12" fluid class="pa-1">
                <v-card class="pa-1" outlined tile>
                  <v-row class="pt-1" dense >
                    <v-col md="1">
                      <BaseDatePicker start v-model="modelSearch.P_FROM_DT" :label="$t('pr_from_date')" ></BaseDatePicker>                  
                    </v-col>               
                    <v-col md="1">
                      <BaseDatePicker default v-model="modelSearch.P_TO_DT" :label="$t('pr_to_date')" ></BaseDatePicker>                   
                    </v-col>
                    <v-col md="1">
                      <BaseDatePicker start v-model="modelSearch.P_DELI_DT_FR" :label="$t('deli_from_date')" ></BaseDatePicker>                  
                    </v-col>               
                    <v-col md="1">
                      <BaseDatePicker default v-model="modelSearch.P_DELI_DT_TO" :label="$t('deli_to_date')" ></BaseDatePicker>                   
                    </v-col>
                  
                    <v-col md="2">
                      <BaseInput :label="$t('search_no')" v-model="modelSearch.P_SEARCH_NO" />              
                    </v-col>             
                    <v-col md="2" >              
                      <BaseSelect :label="$t('budget')" v-model="modelSearch.P_TLG_PO_DEPT_PK" :lstData="dataList.lstDept" item-text="TEXT" item-value="PK" />     
                    </v-col>
                    <v-col md="1" >              
                      <BaseCheckbox :label="$t('balance_yn')" v-model="modelSearch.P_BALANCE_YN" true-value="Y" false-value="N"/>     
                    </v-col>
                    <v-col md="1" style="text-align:center">
                      <i style="color:red; "> {{this.modelSearch.ITEMS }} {{$t('records')}}</i>
                    </v-col>
                    <v-col md="2">
                      <v-row justify="end" class="mr-1">
                        <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="onClickButton('btnSearch')" :disabled="isProcessing" />
                      </v-row>                    
                    </v-col>
                  </v-row>
                  <v-row align="center" justify="space-between" no-gutters >
                    <v-col md="12" class="pa-1">
                      <DataGridView
                            column-resizing-mode="widget"
                            ref="grdDetail"                   
                            sel_procedure="LG_SEL_3010050_POP01_1"
                            upd_procedure=""
                            select_mode="Multiple"
                            :auto_load="false"
                            :max_height="heightGridDetail"                                   
                            @setDataSource="setDataSource1"
                    
                            :filter_paras="[
                            this.modelSearch.P_FROM_DT, 
                            this.modelSearch.P_TO_DT,                             
                            this.modelSearch.P_SEARCH_NO, 
                            this.modelSearch.P_BALANCE_YN,
                            this.modelSearch.P_TLG_PO_DEPT_PK, 
                            this.modelSearch.P_DELI_DT_FR, 
                            this.modelSearch.P_DELI_DT_TO 
                            ]"
                            :update_paras="[
                                'PK'                     
                            ]"
                          :header="[       
                            
                            {dataField:'TLG_PO_PR_M_PK',caption:'TLG_PO_PR_M_PK',allowEditing:false, visible: false },
                            {dataField:'PR_NO',caption:this.$t('pr_no'),allowEditing:false, allowMerge: true },
                            {dataField:'REQ_DATE',caption:this.$t('pr_date'),allowEditing:false, dataType: 'date', allowMerge: true },
                            {dataField:'STATUS',caption:this.$t('status'),allowEditing:false, allowMerge: true},
                            {dataField:'REF_PO_NO',caption:'REF_PO_NO',allowEditing:false, visible: false },
                            {dataField:'TLG_PO_PR_D_PK',caption:'TLG_PO_PR_D_PK',allowEditing:false, visible: false },
                            {dataField:'SEQ',caption:this.$t('seq'),allowEditing:false},
                            {dataField:'TLG_IT_ITEM_PK',caption:'TLG_IT_ITEM_PK',allowEditing:false, visible: false },                            
                            {dataField:'ITEM_CODE',caption:this.$t('item_code'),allowEditing:false},
                            {dataField:'ITEM_NAME',caption:this.$t('item_name'),allowEditing:false, width: 200 },
                            {dataField:'REQ_QTY',caption:this.$t('req_qty'),allowEditing:true,formatFloat:3},
                            {dataField:'PO_QTY',caption:this.$t('po_qty'),allowEditing:true,formatFloat:3},
                            {dataField:'BAL_QTY',caption:this.$t('bal_qty'),allowEditing:true,formatFloat:3},
                            {dataField:'REQ_UOM',caption:this.$t('uom'),allowEditing:true},
                            {dataField:'UNIT_PRICE',caption:this.$t('unit_price'),allowEditing:true,formatFloat:0},
                            
                            {dataField:'TLG_PO_DEPT_PK',caption:'TLG_PO_DEPT_PK',allowEditing:false, visible: false },
                            {dataField:'DEPT_NAME',caption:this.$t('budget'),allowEditing:false}, 
                            {dataField:'TLG_CO_COST_CENTER_PK',caption:'TLG_CO_COST_CENTER_PK',allowEditing:false, visible: false },                             
                            {dataField:'DESCRIPTION',caption:this.$t('remark'),allowEditing:false},
                            {dataField:'ETD_FROM_TIME',caption:this.$t('etd_from_time'),allowEditing:true},
                            {dataField:'ETD_TO_TIME',caption:this.$t('etd_to_time'),allowEditing:true},    
                            {dataField:'ETD_FROM',caption:this.$t('etd_from'),allowEditing:true,dataType:'date'},
                            {dataField:'ETD_TO',caption:this.$t('etd_to'),allowEditing:true,dataType:'date'},                    
                                                        
                            {dataField:'PR_SPECIFICATION',caption:'PR_SPECIFICATION',allowEditing:false, visible: false },
                            {dataField:'PL_NM',caption:this.$t('pl_name'),allowEditing:false},
                            {dataField:'TAC_ABPL_PK',caption:'TAC_ABPL_PK',allowEditing:false, visible: false },
                            {dataField:'AC_NM',caption:this.$t('account_name'),allowEditing:false},
                            {dataField:'TAC_ABACCTCODE_PK',caption:'TAC_ABACCTCODE_PK',allowEditing:false, visible: false },

                          ]"           
                      />             
                    </v-col>
                  </v-row>
                </v-card>
              </v-col>
            </v-row>
            <v-row no-gutters>
              <v-col md="12" fluid class="pa-1">
                <v-card class="pa-2 py-0" outlined tile>
                  <v-row class="pt-1" dense >
                   
                    <v-col md="12">
                      <v-row justify="end" class="mr-1">
                        <BaseButton icon_type="set" :btn_text="$t('select_item')" :disabled="false" @onclick="onClickButton('btnSelectItem')"/>  
                        <BaseButton icon_type="delete" :btn_text="$t('remove_item')" :disabled="false" @onclick="onClickButton('btnRemoveItem')"/>
                        <BaseButton icon_type="select" :btn_text="$t('get_item')" :disabled="false" @onclick="onClickButton('btnGetItem')"/>                      
                      </v-row>
                    
                    </v-col>
                  </v-row>

                  <v-row align="center" justify="space-between" no-gutters >
                    <v-col md="12" class="pa-1">
                      <DataGridView
                            column-resizing-mode="widget"
                            ref="grdFreeItemSelect"                   
                            sel_procedure=""
                            upd_procedure=""
                            select_mode="MultipleHideBox"
                            :auto_load="false"
                            :max_height="heightGridDetail"                                   
                             @cellDblClick="onRowDblClickGrd2"
                            :filter_paras="[]"
                            :update_paras="[
                                'PK'                     
                            ]"
                          :header="[       
                            {dataField:'TLG_PO_PR_M_PK',caption:'TLG_PO_PR_M_PK',allowEditing:false, visible: false },
                            {dataField:'PR_NO',caption:this.$t('pr_no'),allowEditing:false },
                            {dataField:'REQ_DATE',caption:this.$t('pr_date'),allowEditing:false, dataType: 'date' },
                            {dataField:'STATUS',caption:this.$t('status'),allowEditing:false},
                            {dataField:'REF_PO_NO',caption:'REF_PO_NO',allowEditing:false, visible: false },
                            {dataField:'TLG_PO_PR_D_PK',caption:'TLG_PO_PR_D_PK',allowEditing:false, visible: false },
                            {dataField:'SEQ',caption:this.$t('seq'),allowEditing:false},
                            {dataField:'TLG_IT_ITEM_PK',caption:'TLG_IT_ITEM_PK',allowEditing:false, visible: false },                            
                            {dataField:'ITEM_CODE',caption:this.$t('item_code'),allowEditing:false},
                            {dataField:'ITEM_NAME',caption:this.$t('item_name'),allowEditing:false, width: 200 },
                            {dataField:'REQ_QTY',caption:this.$t('req_qty'),allowEditing:true,formatFloat:3},
                            {dataField:'PO_QTY',caption:this.$t('po_qty'),allowEditing:true,formatFloat:3},
                            {dataField:'BAL_QTY',caption:this.$t('bal_qty'),allowEditing:true,formatFloat:3},
                            {dataField:'REQ_UOM',caption:this.$t('uom'),allowEditing:true},
                            {dataField:'UNIT_PRICE',caption:this.$t('unit_price'),allowEditing:true,formatFloat:0},
                            
                            {dataField:'TLG_PO_DEPT_PK',caption:'TLG_PO_DEPT_PK',allowEditing:false, visible: false },
                            {dataField:'DEPT_NAME',caption:this.$t('budget'),allowEditing:false}, 
                            {dataField:'TLG_CO_COST_CENTER_PK',caption:'TLG_CO_COST_CENTER_PK',allowEditing:false, visible: false },                             
                            {dataField:'DESCRIPTION',caption:this.$t('remark'),allowEditing:false},
                            {dataField:'ETD_FROM_TIME',caption:this.$t('etd_from_time'),allowEditing:true},
                            {dataField:'ETD_TO_TIME',caption:this.$t('etd_to_time'),allowEditing:true},    
                            {dataField:'ETD_FROM',caption:this.$t('etd_from'),allowEditing:true,dataType:'date'},
                            {dataField:'ETD_TO',caption:this.$t('etd_to'),allowEditing:true,dataType:'date'},                    
                                                        
                            {dataField:'PR_SPECIFICATION',caption:'PR_SPECIFICATION',allowEditing:false, visible: false },
                            {dataField:'PL_NM',caption:this.$t('pl_name'),allowEditing:false},
                            {dataField:'TAC_ABPL_PK',caption:'TAC_ABPL_PK',allowEditing:false, visible: false },
                            {dataField:'AC_NM',caption:this.$t('account_name'),allowEditing:false},
                            {dataField:'TAC_ABACCTCODE_PK',caption:'TAC_ABACCTCODE_PK',allowEditing:false, visible: false },
                          ]"           
                      />
                    </v-col>
                  </v-row>
                </v-card>
              </v-col>
            </v-row>
            <v-dialog v-model="isShowGDDialog" max-width="1500">
              <v-card outlined tile v-resize="onResize">
                <v-card-title class="headline primary-gradient white--text py-2">{{ $t('gd_dialog') }}</v-card-title>
                <v-container fluid class="pt-0">
                  <GoodsDeliPage ref="refGDDialog"> </GoodsDeliPage>
                </v-container>
              </v-card>     
            </v-dialog>
            <alert-dialog ref="alertDialog" />              
          </v-container>
         </v-card-text>
      </v-card>
    </v-dialog>  
</template>
<script>

import AlertDialog from '@/components/dialog/AlertDialog';
import GoodsDeliPage from '@/pages/50/10/5010020';

export default {
  
  layout: 'default',
  middleware: 'user',
  
  components: { 
    GoodsDeliPage,
    'alert-dialog': AlertDialog,
    },

  data: () => ({   
    dialogIsShow: false,
    modelSearch: { P_DATE_TYPE: "", P_FROM_DT: "", P_TO_DT: "", P_DELI_DT_FR: "", P_DELI_DT_TO: "", P_TLG_PO_DEPT_PK: "", P_SEARCH_NO: "", P_BALANCE_YN: "Y", P_ITEM: "", LST_PK: "", ITEMS: 0},
        

    dataList: { lstCompany: [], lstDept: [], lstDateType:[]},

    dsGrdApprove:[],
    dsGrdCancel:[],

    isShowGDDialog: false,
    MasterPK: "",

  }),
   created() {
      this.onBodyInit();
   },

  mounted() {   

  },

  computed: {
    user() { return this.$store.getters["auth/user"] },   
    heightGridDetail() { return (this.windowHeight-90) * 0.37},
    heightGridCancel() { return (this.windowHeight-90) * 0.37},
  },

  methods: { 
    async onBodyInit() {

      this.dataList.lstDept = await this._execSQL("select pk,BUDGET_NM || ' * '|| BUDGET_LNM TEXT from TAC_ABBUDGET a where  del_if=0 AND LEAF_YN = 'T' order by BUDGET_NM");
      this.dataList.lstDept.unshift({PK: "", TEXT: ""});
      
    },
    setDataSource1(e) {      
      this.modelSearch.ITEMS = Number(this.$refs.grdDetail.getDataSource().length);
    },
    
    onClickButton(obj){
      switch(obj){
        case 'btnSearch':
          this.$refs.grdDetail.loadData();
          break;
        case 'btnSelectItem':
           this.onAddGrd1();
          break;
        case 'btnGetItem':
          let l_last_po_no = "";          
          let l_comma = "";
          for(let i = 0; i < this.$refs.grdFreeItemSelect.getDataSource().length; i++) 
          {
            if ( l_last_po_no != this.$refs.grdFreeItemSelect.getDataSource()[i].SLIP_NO )
            {
              this.ArrayPONo = this.ArrayPONo + l_comma + this.$refs.grdFreeItemSelect.getDataSource()[i].SLIP_NO;
              
              l_last_po_no = this.$refs.grdFreeItemSelect.getDataSource()[i].SLIP_NO;
              l_comma = ",";
            }	
          }
          this.callBackData(this.$refs.grdFreeItemSelect.getDataSource());
          break;
        case 'btnRemoveItem':
          this.$refs.grdFreeItemSelect.deleteRows();
          break;
      }
    },

     onAddGrd1(){  
      let arrRowSelected =  this.$refs.grdDetail.getSelectRowsData();
      var arrRowFreeItem = this.$refs.grdFreeItemSelect.getDataSource();
      for(let i = 0; i < arrRowSelected.length; i++){ 
          let p_status = "I";
          arrRowFreeItem.forEach((row) => {
            if (arrRowSelected[i].TLG_PO_PR_D_PK == row.TLG_PO_PR_D_PK) {
              p_status = "U";              
            }
          });
          if (p_status == "I")
          {
            let rowData = arrRowSelected[i];                      
            this.$refs.grdFreeItemSelect.addRowStruct(rowData);   
          }               
      } 
             
    },
    
    onRowDblClickGrd2(_event){
      this.$refs.grdFreeItemSelect.deleteRows();
    },
      
    callBackData(_data) {
      this.$emit("callBackData", _data);
      this.dialogIsShow = false;
      this.$refs.grdDetail.Clear()
      this.$refs.grdFreeItemSelect.Clear()
    },
    
  }
}
</script>
