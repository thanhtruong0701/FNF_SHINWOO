<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">
    <v-row no-gutters>     
      <v-col md="12" class="pa-1">       
        <v-row no-gutters>
          <v-col md="12">
            <v-card class="pa-2 pt-0" v-show="selectedTab === '1'">
              <v-row align="center" justify="space-between" no-gutters>               
                <v-col md="12">
                  <v-card class="pa-2 py-0 rounded" outlined tile>
                     <v-row align="center" justify="space-between" >
                        <v-col md="3" class="pt-3">
                          <v-select
                              v-model="modelSearch.P_TCO_COMPANY_PK"
                              :label="$t('company')"
                              :items="dataList.lstCompany1"
                              item-value="PK"
                              item-text="TEXT"
                              @change="onChangeField('lstCompany1')"
                              dense
                              cache-items
                              hide-details
                          />
                        </v-col>
                        <v-col md="1" class="pt-3">
                          <v-select
                              v-model="modelSearch.P_TAC_ABPL_PK"
                              :label="$t('biz_center')"
                              :items="dataList.lstBizCenter1"
                              item-value="PK"
                              item-text="TEXT"
                              dense
                              cache-items
                              hide-details
                          />
                        </v-col>
                        <v-col md="2"  class="pt-3">
                          <date-picker
                                      :inputValue="modelSearch.P_APPLY_FROM_FR"
                                      :label="$t('apply_from_from')"
                                      @returnValue="modelSearch.P_APPLY_FROM_FR = $event"
                                      :isClearable="true"
                                      :defaultType="''"
                                      placeholder=" "
                              ></date-picker>                                             
                        </v-col>
                        <v-col md="2"  class="pt-3">
                              <date-picker
                                      :inputValue="modelSearch.P_APPLY_FROM_TO"
                                      :label="$t('apply_from_to')"
                                      @returnValue="modelSearch.P_APPLY_FROM_TO = $event"
                                      :isClearable="true"
                                      :defaultType="''"
                                      placeholder=" "
                              ></date-picker>                           
                        </v-col>
                         <v-col md="2"  class="pt-3">
                            <date-picker
                                      :inputValue="modelSearch.P_APPLY_TO_FR"
                                      :label="$t('apply_to_from')"
                                      @returnValue="modelSearch.P_APPLY_TO_FR = $event"
                                      :isClearable="true"
                                      :defaultType="''"
                                      placeholder=" "
                              ></date-picker>                                                   
                        </v-col>
                        <v-col md="2"  class="pt-3">
                            <date-picker
                                      :inputValue="modelSearch.P_APPLY_TO_TO"
                                      :label="$t('apply_to_to')"
                                      @returnValue="modelSearch.P_APPLY_TO_TO = $event"
                                      :isClearable="true"
                                      :defaultType="''"
                                      placeholder=" "
                              ></date-picker>                                                            
                        </v-col>                       
                     </v-row>
                    <v-row align="center" justify="space-between" > 
                    <v-col md="3" class="pt-0">
                                  <v-text-field
                                    :label="$t('consignor')"
                                    v-model="modelSearch.txtPartnerName01"
                                    @dblclick="onClickLabel('CUSTOMER01')"
                                    readonly
                                    dense
                                    hide-details
                                  >
                                    <template v-slot:append>
                                      <v-tooltip bottom>
                                        <template v-slot:activator="{ on }">
                                          <v-icon
                                            v-on="on"
                                            :color="currentTheme"
                                            @click="onClickLabel('CUSTOMER01')"
                                            >mdi-window-restore</v-icon
                                          >
                                        </template>
                                      </v-tooltip>
                                      <v-tooltip bottom>
                                        <template v-slot:activator="{ on }">
                                          <v-icon
                                            v-on="on"
                                            :color="currentTheme"
                                            @click="onClearDeliTo"
                                            >mdi-eraser</v-icon
                                          >
                                        </template>
                                      </v-tooltip>
                                    </template>
                                  </v-text-field>
                      </v-col>                                
                      
                      <v-col md="3" class="pt-0">
                        <v-select
                          v-model="modelSearch.P_TLG_IT_ITEMGRP_PK"
                          :label="$t('item_group')"
                          item-value="CODE"
                          item-text="NAME"
                          :items="dataList.lstItemGroup01"                    
                          dense
                          hide-details                    
                        />
                      </v-col> 
                      <v-col md="2" class="pt-0">
                        <v-text-field
                          v-model="modelSearch.P_ITEM_SEARCH"
                          :label="$t('item')"                   
                          clearable
                          dense
                          hide-details
                          @keypress.enter="onClickButton('btnSearch')" 
                        />
                      </v-col>                                  
                      <v-col md="2" class="pt-0">
                        <v-select                
                          :label="$t('price_type')"
                          v-model="modelSearch.P_PRICE_TYPE"                   
                          item-value="CODE"
                          item-text="NAME"
                          :items="dataList.lstPriceType01"               
                          dense
                          cache-items
                          hide-details

                        />
                      </v-col>    
                      <v-col md="2" class="pt-0">
                        <v-select               
                          :label="$t('ccy')"
                          v-model="modelSearch.P_CCY"                   
                          item-value="CODE"
                          item-text="NAME"
                          :items="dataList.lstCurrency01"               
                          dense
                          cache-items
                          hide-details
                        />
                      </v-col>                                                                
                    </v-row>                    
                  </v-card>
                  <v-card class="pa-2 py-0 rounded" outlined tile>
                        <v-row align="center" justify="space-between"> 
                          <v-col md="1" class="pt-3">
                            <v-select
                              v-model="modelSet.lstColumns"
                              :label="$t('columns_set')"
                              item-value="CODE"
                              item-text="NAME"  
                              :items="dataList.lstColumns"                                     
                              dense
                              hide-details                    
                            />
                          </v-col>                                       
                          <v-col md="1" class="pt-3">
                            <v-select
                              v-model="modelSet.lstUOM "
                              :label="$t('ord_uom')"
                              item-value="CODE"
                              item-text="NAME"  
                              :items="dataList.lstUOM"                                     
                              dense
                              hide-details                    
                            />
                          </v-col>  
                          <v-col md="1" class="pt-3">
                            <v-select
                              v-model="modelSet.lstPriceType02"
                              :label="$t('price_type')"
                              item-value="CODE"
                              item-text="NAME"  
                              :items="dataList.lstPriceType02"                                     
                              dense
                              hide-details                    
                            />
                          </v-col>  
                          <v-col md="1" class="pt-3">
                            <v-select
                              v-model="modelSet.lstCurrency02"
                              :label="$t('ccy')"
                              item-value="CODE"
                              item-text="NAME"  
                              :items="dataList.lstCurrency02"                                     
                              dense
                              hide-details                    
                            />
                          </v-col>                                              
                          <v-col md="1" class="pt-3">

                            <v-menu
                              ref="menuFromDt"
                              :close-on-content-click="true"
                              :return-value.sync="modelSet.date_Apply"
                              transition="scale-transition"
                              offset-y
                              max-width="290px"
                              min-width="290px"
                            >
                              <template v-slot:activator="{ on, attrs }">
                                <v-text-field
                                  v-model="modelSet.date_Apply"
                                  :label="$t('apply_date')"
                                  readonly
                                  hide-details
                                  dense
                                  v-bind="attrs"
                                  v-on="on"
                                ></v-text-field>
                              </template>
                              <v-date-picker
                                v-model="modelSet.date_Apply"
                                type="date"
                                no-title
                                scrollable
                                @input="$refs.menuFromDt.save(modelSet.date_Apply)"
                              ></v-date-picker>
                            </v-menu>                
                          </v-col>    
                          <v-col md="1" class="pt-3">  
                            <v-row justify="end" class="mr-1"> 
                              <BaseButton icon_type="move_down" :btn_text="$t('set_data')" :disabled="isProcessing" @onclick="onClickButton('btnSetData')"/>                                                                                              
                             </v-row> 
                          </v-col>
                           <v-col md="2" class="pt-3"  align="center">
                            <i style="color:red; ">{{$t('rows')}} : {{this.dataGrid2.length }}  </i>    
                          </v-col>
                          <v-col md="4" class="pt-3">  
                              <v-row justify="end" class="mr-1"> 
                                  <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClickButton('btnSearch')"/>                                   
                                  <BaseButton icon_type="add_new" :btn_text="$t('btn_add')" :disabled="isProcessing" @onclick="onClickButton('btnAddNew')"/>                                                                                
                                  <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="isProcessing" @onclick="onClickButton('btnSave')"/>
                                  <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="isProcessing"  @onclick="onClickButton('btnDelete')"/>
                              </v-row>                                                                                                  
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
                    sel_procedure="CW_SEL_CS10040_1"
                    upd_procedure="CW_UPD_CS10040_1"
                    select_mode="MultipleHideBox"
                    :auto_load="false"
                    :max_height="limitHeight"
                   
                    :filter_paras="[
                          this.modelSearch.P_TCO_COMPANY_PK,
                          this.modelSearch.P_TAC_ABPL_PK,
                          this.modelSearch.P_TCO_BUSPARTNER_PK,
                          this.modelSearch.P_APPLY_FROM_FR,
                          this.modelSearch.P_APPLY_FROM_TO,
                          this.modelSearch.P_APPLY_TO_FR,
                          this.modelSearch.P_APPLY_TO_TO,
                          this.modelSearch.P_TLG_IT_ITEMGRP_PK  ,
                          this.modelSearch.P_ITEM_SEARCH,
                          this.modelSearch.P_PRICE_TYPE,
                          this.modelSearch.P_CCY 
                      ]"                   
                    :update_paras="[
                        'PK',
                        'TCO_COMPANY_PK',
                        'TAC_ABPL_PK',
                        'CUST_GROUP',
                        'CONSIGNOR',
                        'GRP_NM',
                        'ITEM_CODE',
                        'ITEM_NAME',
                        'PRICE_TYPE',
                        'UOM',                                                
                        'UNIT_PRICE',
                        'CCY',
                        'PLUS_MINUS_PERCENT', 
                        'APPLY_FROM',
                        'APPLY_TO',
                        'DESCRIPTION', 
                        'TCO_BUSPARTNER_PK',
                        'TLG_IT_ITEM_PK'
                      ]"
                  :header="[  
                    {dataField: 'TCO_COMPANY_PK',caption: this.$t('company'), allowEditing: true,
                      lookup: { dataSource: this.dataList.lstCompany1, displayExpr:'TEXT', valueExpr: 'PK' } 
                    }, 
                    {dataField: 'TAC_ABPL_PK',caption: this.$t('biz_center'), allowEditing: true,
                      lookup: { dataSource: this.dataList.lstBizCenter1, displayExpr:'TEXT', valueExpr: 'PK' } 
                    },                       
                    {dataField: 'CUST_GROUP',caption: this.$t('consignor_group'), allowEditing: false },   
                    {dataField: 'CONSIGNOR',caption: this.$t('consignor'), allowEditing: false }, 
                    {dataField: 'GRP_NM',caption: this.$t('item_group'), allowEditing: false },  
                    {dataField: 'ITEM_CODE',caption: this.$t('item_code'), allowEditing: false }, 
                    {dataField: 'ITEM_NAME',caption: this.$t('item_name'), allowEditing: false },       
                    {dataField: 'PRICE_TYPE',caption: this.$t('price_type'), allowEditing: true,
                      lookup: { dataSource: this.dataList.lstPriceType02, displayExpr:'NAME', valueExpr: 'CODE' } 
                    },                  
                    {dataField: 'UOM',caption: this.$t('uom'), allowEditing: true,
                      lookup: { dataSource: this.dataList.lstUOM, displayExpr:'NAME', valueExpr: 'CODE' } 
                    },
                    {dataField: 'CCY',caption: this.$t('ccy'), allowEditing: true,
                      lookup: { dataSource: this.dataList.lstCurrency01, displayExpr:'NAME', valueExpr: 'CODE' } 
                    }, 
                    {dataField: 'UNIT_PRICE',caption: this.$t('unit_price'), allowEditing: true, formatFloat:'2' },                      
                    {dataField: 'PLUS_MINUS_PERCENT',caption: this.$t('plus_minus'), allowEditing: true, formatFloat:'2' }, 
                    {dataField: 'APPLY_FROM',caption: this.$t('apply_from_date'), allowEditing: true,     dataType:'date' },                                                                      
                    {dataField: 'APPLY_TO',caption: this.$t('apply_to_date'), allowEditing: true,     dataType:'date' },                                                                        
                    {dataField: 'DESCRIPTION',caption: this.$t('remark'), allowEditing: true }                                                       
                  ]"           
                  />
                </v-col>
              </v-row>
            </v-card>                      
          </v-col>
        </v-row>
      </v-col>
    </v-row>    
       
    <confirm-dialog ref="confirmDialog" @onConfirm="onClickButton('btnAgreeCF')"></confirm-dialog>
    <alert-dialog ref="alertDialog"></alert-dialog>
    <partner-dialog ref="delitoDialog" @callBackData="mappingPartner" />
    <free-item-dialog ref="refFreeItemDialog"  @callBackData="callBackFreeItem" />
    
  </v-container>
</template>

<script>
import ConfirmDialog from "@/components/dialog/ConfirmDialog";
import AlertDialog from "@/components/dialog/AlertDialog";
import PartnerDialog from '@/components/dialog/PartnerDialog';
import DateControlPicker from '@/components/control/DateControl';
import FreeItemDialog from '@/pages/CS/10/CS10040_POP01';
import DatePicker from "@/components/control/DatePicker";
import DataGridView from "@/components/control/DataGridView";

export default {
  layout: "default",
  middleware: "user",

  components: {
    "date-picker": DatePicker,
    'date-control': DateControlPicker,
    'partner-dialog' : PartnerDialog,
    'free-item-dialog': FreeItemDialog,
    DataGridView,
    ConfirmDialog,
    AlertDialog
  },
  data: () => ({
    dataList: {
      lstCompany1: [],
      lstCompany2: [],
      lstBizCenter1: [],
      lstBizCenter2: [],
      lstPriceType01: [],
      lstPriceType02: [],
      lstCurrency01: [],      
      lstCurrency02: [],  
      lstUOM: [],
      selectList:[],
      selectedDatas:[]
    },
    selectedTab: "1",
    CustomerType: "",
    chkCheckAll1: false,
       
    modelSet: {      
      txtPartnerPK02: "",
      txtPartnerName02:"",
      lstPriceType02:"",
      lstCurrency02: "",
      lstUOM: "",
      txtRatio: "",      
      lstColumns: "",     
      date_Apply: "",
      lstTransType02: ""
    },
    modelSearch:{
      txtPartnerName01:"",
      P_TCO_COMPANY_PK: "",
      P_TAC_ABPL_PK: "",
      P_TCO_BUSPARTNER_PK: "",
      P_APPLY_FROM_FR: "",
      P_APPLY_FROM_TO: "",
      P_APPLY_TO_FR: "",
      P_APPLY_TO_TO: "",
      P_TLG_IT_ITEMGRP_PK: "",
      P_ITEM_SEARCH: "",
      P_PRICE_TYPE: ""
    },
    format:{
      qty01: "###,###,###.00",
      ratio01: "###,###,###.00",
      price01: "###,###,###.00"
    },
    dataGrid2: [],


    objClick: "",
    
    cellDblClickGrdDetail: {}
  }),
  created() {
    /*TODO: */ 
    this.SYS_SEL_LIST_COMPANY([this.user.PK]); 
    let today = new Date();
    this.modelSet.INPUT_DATE = this._CurrentDate("-");
        
    this.CW_LST_CS10040(["COLUMNS", "", this.user.PK]);
    this.CW_LST_CS10040(["UOM", "", this.user.PK]);
    this.CW_LST_CS10040(["ITEMGROUP", "", this.user.PK]);
    this.getListCodes();
    this.modelSearch.P_APPLY_FROM_FR = null;
    this.modelSearch.P_APPLY_FROM_TO = null;
    this.modelSearch.P_APPLY_TO_FR = null;
    this.modelSearch.P_APPLY_TO_TO = null;
  },


  watch: {
    chkCheckAll1(value)
    {
      this.onChangCheckAll(value);
    }
  },
  mounted() {
  
    /*TODO: */
  },
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    limitHeight() {
      return this.windowHeight - 350;
    }
  },
  methods: {

    onClearDeliTo()
    {      
      this.modelSearch.P_TCO_BUSPARTNER_PK = '';
      this.modelSearch.txtPartnerName01 = '';     
    },
    mappingPartner(item) {      
      if(item){    
        if (this.CustomerType == 'CUSTOMER01')
        {
          this.modelSearch.P_TCO_BUSPARTNER_PK = item.PK;        
          this.modelSearch.txtPartnerName01 = item.PARTNER_ID+" - "+item.PARTNER_NAME;
        }
        else if (this.CustomerType == 'CUSTOMER02')
        {
          this.modelSet.txtPartnerPK02 = item.PK;        
          this.modelSet.txtPartnerName02 = item.PARTNER_ID+" - "+item.PARTNER_NAME;
        }
        else if (this.CustomerType == 'BILL_TO_PK')
        {
          this.$refs.grdDetail.instance.cellValue(this.cellDblClickGrdDetail.rowIndex,"BILL_TO_PK", item.PK);
          this.$refs.grdDetail.instance.cellValue(this.cellDblClickGrdDetail.rowIndex,"CUSTOMER", item.PARTNER_ID+" - "+item.PARTNER_NAME);
          this.$refs.grdDetail.instance.cellValue(this.cellDblClickGrdDetail.rowIndex,"_rowstatus", "UPDATE");
          this.$refs.grdDetail.instance.saveEditData();
        }
        else if (this.CustomerType == 'BILL_TO_PK')
        {
          this.$refs.grdDetail.instance.cellValue(this.cellDblClickGrdDetail.rowIndex,"BILL_TO_PK", item.PK);
          this.$refs.grdDetail.instance.cellValue(this.cellDblClickGrdDetail.rowIndex,"CUSTOMER", item.PARTNER_ID+" - "+item.PARTNER_NAME);
          if ( this.$refs.grdDetail.instance.cellValue(this.cellDblClickGrdDetail.rowIndex,"DELI_TO_PK") == null)
          {
             this.$refs.grdDetail.instance.cellValue(this.cellDblClickGrdDetail.rowIndex,"DELI_TO_PK", item.PK);
            this.$refs.grdDetail.instance.cellValue(this.cellDblClickGrdDetail.rowIndex,"DELI_TO", item.PARTNER_ID+" - "+item.PARTNER_NAME);
          }
          this.$refs.grdDetail.instance.cellValue(this.cellDblClickGrdDetail.rowIndex,"_rowstatus", "UPDATE");
          this.$refs.grdDetail.instance.saveEditData();
        }
        else if (this.CustomerType == 'DELI_TO_PK')
        {
          this.$refs.grdDetail.instance.cellValue(this.cellDblClickGrdDetail.rowIndex,"DELI_TO_PK", item.PK);
          this.$refs.grdDetail.instance.cellValue(this.cellDblClickGrdDetail.rowIndex,"DELI_TO", item.PARTNER_ID+" - "+item.PARTNER_NAME);
           if ( this.$refs.grdDetail.instance.cellValue(this.cellDblClickGrdDetail.rowIndex,"BILL_TO_PK") == null)
          {
            this.$refs.grdDetail.instance.cellValue(this.cellDblClickGrdDetail.rowIndex,"BILL_TO_PK", item.PK);
            this.$refs.grdDetail.instance.cellValue(this.cellDblClickGrdDetail.rowIndex,"CUSTOMER", item.PARTNER_ID+" - "+item.PARTNER_NAME);
          }
          this.$refs.grdDetail.instance.cellValue(this.cellDblClickGrdDetail.rowIndex,"_rowstatus", "UPDATE");
          this.$refs.grdDetail.instance.saveEditData();
        }
      }
    },

    onChangCheckAll(value)
    {
      let updValue1 = (value ? "Y":"N");
      let arrRowSelected = this.$refs.grdDetail.instance.getSelectedRowsData();
              if (arrRowSelected.length > 0)
              {
                  for (let i = 0; i < arrRowSelected.length; i++) 
                  {
                      if (this._hasValue(arrRowSelected[i].PK)) {
                        let arrIdx = this.dataGrid2.findIndex( e => e.PK == arrRowSelected[i].PK );                                         
                        this.dataGrid2[arrIdx]["CONFIRM_YN"] = updValue1;                                                                      
                        this.dataGrid2[arrIdx]._rowstatus = "UPDATE";                                   
                      } 
                  } 
              }  
              else
              {
                for (let i = 0; i < this.dataGrid2.length; i++) 
                {                                                        
                  this.dataGrid2[i]["CONFIRM_YN"] = updValue1;                                                      
                  this.dataGrid2[i]._rowstatus = "UPDATE";                                                    
                }
              }       

    },

    onClickLabel(obj){
      if(this.isPopYN)
      {
        return
      }
      switch(obj){
        case 'CUSTOMER01':
          this.CustomerType = obj;
          this.$refs.delitoDialog.dialogIsShow = true;
          break;
        case 'CUSTOMER02':
          this.CustomerType = obj;
          this.$refs.delitoDialog.dialogIsShow = true;
          break;  
      }
    },

    onClickButton(obj) {
      switch (obj) {
        case "btnSearch":
          this.$refs.grdDetail01.loadData();        
          break;       
        case "btnAddNew":         
           if (!this._hasValue(this.modelSearch.P_TCO_BUSPARTNER_PK) || !this._hasValue(this.modelSearch.P_TAC_ABPL_PK))
           {
             this.showNotification("danger", this.$t("pls_choose_consignor_first"), "");
             return;
           }
           this.$refs.refFreeItemDialog.dataGrid1 = [];
           this.$refs.refFreeItemDialog.dataGrid2 = [];
           this.$refs.refFreeItemDialog.P_TCO_BUSPARTNER_PK = this.modelSearch.P_TCO_BUSPARTNER_PK;
           this.$refs.refFreeItemDialog.dialogIsShow = true;
          break;
        case "btnSave":
          this.objClick = "btnSave";
          this.$refs.confirmDialog.showConfirm(
            this.$t("do_you_want_save")
          );
          break;
        case "btnDelete":
          this.objClick = "btnDelete";
          this.$refs.confirmDialog.showConfirm(
            this.$t("do_you_want_delete"),
            "warning"
          );
          break;  
        case "btnGetSOPrice":
          this.objClick = "btnGetSOPrice";
          this.$refs.confirmDialog.showConfirm(
            this.$t("do_you_want_to_get_price_from_sale_order")
          );
          break;   
          
         case "btnSetData":                        
            let isUpdate = false;
            let colindex1 = "";
            let colindex2 = "";
            let updateValue1 = "";
            let updateValue2 = "";
            switch(this.modelSet.lstColumns)
            {
              case "CUS":
                  colindex1 = "BILL_TO_PK";
                  colindex2 = "CUSTOMER";
                  updateValue1 = this.modelSet.txtPartnerPK02;
                  updateValue2 = this.modelSet.txtPartnerName02;
              break;             
              case "UOM":
                  colindex1 = "UOM";
                  colindex2 = "";
                  updateValue1 = this.modelSet.lstUOM;
                  updateValue2 = "";
              break;
              case "PRI":
                  colindex1 = "PRICE_TYPE";
                  colindex2 = "";
                  updateValue1 = this.modelSet.lstPriceType02;
                  updateValue2 = "";
              break;              
              case "CCY":
                  colindex1 = "CCY";
                  colindex2 = "";
                  updateValue1 = this.modelSet.lstCurrency02;
                  updateValue2 = "";
              break;             
              case "FRO":
                  colindex1 = "APPLY_FROM";
                  colindex2 = "";
                  updateValue1 = this.modelSet.date_Apply;
                  updateValue2 = "";
              break;
              case "TO":
                  colindex1 = "APPLY_TO";
                  colindex2 = "";
                  updateValue1 = this.modelSet.date_Apply;
                  updateValue2 = "";
              break;
            }
            if (updateValue1  == "")
            {
              this.showNotification("danger", this.$t('please_input_data_beforce_set!'), "");   
              return; 
            }     
            let selectRows = this.$refs.grdDetail01.getSelectRowsData().length;    
            if (selectRows > 0)
              {
                  for (let i = 0; i < selectRows; i++) 
                  {
                        let pk = this.$refs.grdDetail01.getSelectRowsData()[i].PK;
                        this.$refs.grdDetail01.setCellValue(colindex1,updateValue1,pk);
                        if (colindex2 != "")
                        {
                          this.$refs.grdDetail01.setCellValue(colindex2,updateValue2,pk);
                        }                               
                  } 
              }  
            else
              {
                for (let i = 0; i < this.$refs.grdDetail01.getDataSource().length; i++) 
                {                                                                            
                  let pk = this.$refs.grdDetail01.getDataSource()[i].PK;
                  this.$refs.grdDetail01.setCellValue(colindex1,updateValue1,pk);           
                  if (colindex2 != "")
                  {
                    this.$refs.grdDetail01.setCellValue(colindex2,updateValue2,pk);
                  }                                                                                
                }                   
              }
            
        break;

        case "btnAgreeCF":    
          if (this.objClick == "btnSave") {
            this.$refs.grdDetail01.saveData();          
          } else if (this.objClick == "btnDelete") {
            this.$refs.grdDetail01.deleteRows();
          } 
          
          break;        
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

    callBackFreeItem(objData) {
      if (objData) {
        objData.forEach(item => {
          let ccyIndex = 0 ; 
          let insertRow = {};                     
          insertRow.PK = this._uniqueID(); 
          if (this._hasValue(this.modelSearch.P_TCO_COMPANY_PK))
          {
            insertRow.TCO_COMPANY_PK = this.modelSearch.P_TCO_COMPANY_PK;
          }      
          else
          {
            insertRow.TCO_COMPANY_PK = this.dataList.lstCompany1[0]["PK"] ; 
          }    
          if (this._hasValue(this.modelSearch.P_TAC_ABPL_PK))
          {
            insertRow.TAC_ABPL_PK = this.modelSearch.P_TAC_ABPL_PK;
          }      
          else
          {
            insertRow.TAC_ABPL_PK = this.dataList.lstBizCenter1[0]["PK"] ; 
          }
          insertRow.CUST_GROUP = "" ; 
          insertRow.CONSIGNOR = this.modelSearch.txtPartnerName01;                     
          insertRow.GRP_NM = item.GRP_NM;                              
          insertRow.ITEM_CODE = item.ITEM_CODE;
          insertRow.ITEM_NAME = item.ITEM_NAME;          
          if (this._hasValue(this.modelSet.lstPriceType02))
          {
            insertRow.PRICE_TYPE = this.modelSet.lstPriceType02;
          } 
          else if(this.dataList.lstPriceType02.length > 0)
          {
            insertRow.PRICE_TYPE = this.dataList.lstPriceType02[0]["CODE"];
          } 
          insertRow.UOM = item.UOM;
          insertRow.UNIT_PRICE =  0;
          if (this._hasValue(this.modelSet.lstCurrency02))
          {
            insertRow.CCY = this.modelSet.lstCurrency02;
          } 
          else if(this.dataList.lstCurrency02.length > 0)
          {
            insertRow.CCY = this.dataList.lstCurrency02[0]["CODE"];
          } 
          insertRow.PLUS_MINUS_PERCENT =  0;
          insertRow.APPLY_FROM =  null;   
          insertRow.APPLY_TO =  null;  
          insertRow.DESCRIPTION =  "";   
          insertRow.TCO_BUSPARTNER_PK = this.modelSearch.P_TCO_BUSPARTNER_PK;
          insertRow.TLG_IT_ITEM_PK = item.TLG_IT_ITEM_PK;
          this.$refs.grdDetail01.addRowStruct(insertRow); 
        });
      }
    },
         
    /*NOTE: */
    

    onEndEditGrid(e) {     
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
        this.modelSearch.P_TAC_ABPL_PK = this.dataList.lstBizCenter1[0]["PK"];        
      }    
      this.$refs.grdDetail01.reRender(); 
    },
    async getListCodes() {
      let lstCommoncode = await this._getCommonCode2( ['LGCM0100','LGCM0130'],  this.user.TCO_COMPANY_PK  );
      this.dataList.lstCurrency01 = lstCommoncode[0];
      this.dataList.lstPriceType01 = lstCommoncode[1];   
      
      this.dataList.lstCurrency02 =  [...this.dataList.lstCurrency01];
      this.dataList.lstCurrency01.unshift({ CODE: "", NAME: "All" });                    
      this.modelSearch.lstCurrency01 = "";   
      if (this.dataList.lstCurrency02.length > 0) {
            this.modelSet.lstCurrency02 = this.dataList.lstCurrency02[0]["CODE"];
      }       
      
      this.dataList.lstPriceType02  = [...this.dataList.lstPriceType01];
      this.dataList.lstPriceType01.unshift({ CODE: "", NAME: "All" });
      if (this.dataList.lstPriceType01.length > 0) {
            this.modelSearch.lstPriceType01 = this.dataList.lstPriceType01[0]["CODE"];
          }  
     if (this.dataList.lstPriceType02.length > 0) {
            this.modelSet.lstPriceType02 = this.dataList.lstPriceType02[0]["CODE"];
          }     
    },
    /*NOTE: */
    async CW_LST_CS10040(_param) {
      const dso = {
        type: "list",
        selpro: "CW_LST_CS10040",
        para: _param
      };
      switch (_param[0]) {
        case "PRICETYPE":
          this.dataList.lstPriceType01 = await this._dsoCall(dso, "select", false);
          this.dataList.lstPriceType02  = [...this.dataList.lstPriceType01];
          this.dataList.lstPriceType01.unshift({ CODE: "", NAME: "All" });
          if (this.dataList.lstPriceType01.length > 0) {
            this.modelSearch.lstPriceType01 = this.dataList.lstPriceType01[0]["CODE"];
          }  
          if (this.dataList.lstPriceType02.length > 0) {
            this.modelSet.lstPriceType02 = this.dataList.lstPriceType02[0]["CODE"];
          }          
          break;
                  
        case "UOM":
          this.dataList.lstUOM = await this._dsoCall(dso, "select", false);                         
          if (this.dataList.lstUOM.length > 0) {
               this.modelSet.lstUOM = this.dataList.lstUOM[0]["CODE"];
           }
          break;
                      
        case "CCY":
          this.dataList.lstCurrency01 = await this._dsoCall(dso, "select", false);
          this.dataList.lstCurrency02 =  [...this.dataList.lstCurrency01];
          this.dataList.lstCurrency01.unshift({ CODE: "", NAME: "All" });                    
          this.modelSearch.lstCurrency01 = "";   
          if (this.dataList.lstTransType02.length > 0) {
            this.modelSet.lstCurrency02 = this.dataList.lstCurrency02[0]["CODE"];
          }          
          break;
        case "COLUMNS":
          this.dataList.lstColumns = await this._dsoCall(dso, "select", false);                             
           if (this.dataList.lstColumns.length > 0) {
            this.modelSet.lstColumns = this.dataList.lstColumns[0]["CODE"];
          }         
          break;   
         case "ITEMGROUP":
          this.dataList.lstItemGroup01 = await this._dsoCall(dso, "select", false);
          this.dataList.lstItemGroup01.unshift({ CODE: "", NAME: "All" });                                     
           if (this.dataList.lstItemGroup01.length > 0) {
            this.modelSearch.lstItemGroup01 = this.dataList.lstItemGroup01[0]["CODE"];
          }         
          break;                        
      }
    }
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
