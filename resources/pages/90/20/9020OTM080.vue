<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">
    <v-card class="pa-2 pt-0">
      <v-row align="center" justify="space-between" class="pt-2">
        <v-col md="2" class="pt-0">
          <BaseSelect
            :label="$t('company')"
            v-model="common.lstCompany"
            :lstData="dataList.lstCompany1"
            item-text="TEXT"
            item-value="PK"                   
          />                
        </v-col>               
        <v-col md="2" class="pt-0">
          <BaseInput
              v-model="common.txtCustomerName"
              :label="$t('customer')"
              readonly
            >
            <template v-slot:append>
              <BaseButton icon_type="reset" onlyIcon @onclick="onClearData('CUSTOMER01')" />           
              <BaseButton icon_type="find" onlyIcon @onclick="onPopup('CUSTOMER01')" />
            </template>
          </BaseInput>  
        </v-col>  
        <v-col md="3" class="pt-0">
          <BaseInput
              v-model="common.txtItemName"
              :label="$t('item')"
              readonly
            >
            <template v-slot:append>
              <BaseButton icon_type="reset" onlyIcon @onclick="onClearData('ITEM1')" />           
              <BaseButton icon_type="find" onlyIcon @onclick="onPopup('ITEM1')" />
            </template>
          </BaseInput>      
        </v-col>    
        <v-col md="1" class="pt-0">                   
          <BaseSelect
            :label="$t('order_type')"
            v-model="common.lstOrderType2"
            :lstData="dataList.lstOrderType2"
            item-text="TEXT"
            item-value="PK"                   
          />         
        </v-col>      
        <v-col md="2" class="pt-0">
          <BaseSelect
            :label="$t('process')"
            v-model="common.lstWorkProcess"
            :lstData="dataList.lstWorkProcess"
            item-text="TEXT"
            item-value="PK"                   
          />                
        </v-col>    
        <v-col md="2" class="pt-0">
          <BaseSelect
            :label="$t('line')"
            v-model="common.lstLine"
            :lstData="dataList.lstLine"
            item-text="TEXT"
            item-value="PK"                   
          />                
        </v-col>          
      </v-row>
    </v-card>    
    
    <BaseTabs>
      <BaseTab :name="$t('tab_monthly')">
            <v-row align="center" justify="space-between" class="pt-1">
              <v-col cols="2" class="pt-0">              
                <BaseDatePicker v-model="dtMFrom" month default :label="$t('month_from')"></BaseDatePicker>                                        
              </v-col>
              <v-col cols="2" class="pt-0">
                <BaseDatePicker v-model="dtMTo" month default :label="$t('month_to')"></BaseDatePicker> 
              </v-col>
              <v-col cols="1" class="pt-0">
                <v-row justify="end" class="mr-1">
                  <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="OnSearch(1)"/>
                </v-row>
              </v-col>
              <v-col cols="2" class="pt-0">
                <v-row justify="center" class="mr-1">
                  <v-btn class="ma-1" icon tile :color="currentTheme"  @click="OnToggle('1', 'left')"  :disabled="isProcessing">
                    <v-icon>mdi-arrow-left-bold-circle</v-icon>
                  </v-btn>
                   <v-btn class="ma-1" icon tile :color="currentTheme"  @click="OnToggle('1', 'none')"  :disabled="isProcessing">                   
                    <v-icon>mdi-arrow-left-right-bold-outline</v-icon>
                  </v-btn>
                  <v-btn class="ma-1" icon tile :color="currentTheme"  @click="OnToggle('1', 'right')"  :disabled="isProcessing">                   
                    <v-icon>mdi-arrow-right-bold-circle</v-icon>
                  </v-btn>
                </v-row>
              </v-col>
              <v-col cols="5" class="pt-0">
                
              </v-col>
            </v-row>
        <v-row align="center" justify="space-between" class="pt-0">
          <v-col :cols="this.width11" class="pt-0">    
            <v-card class="pt-0">
              <v-row align="center" justify="space-between" class="pt-0">
                <v-col cols="12" class="pl-5 pt-0">              
                  <i> <b>{{$t('loss_time_rate')}}</b> </i>                                          
                </v-col>             
              </v-row>
              
              <v-row align="center" justify="space-between" class="pt-0">
                <v-col cols="12" class="pt-0">
                  <DataGridView ref="grdDetail11" 
                    column-resizing-mode="widget" 
                    :auto_load="false" select_mode="MultipleHideBox" 
                    :max_height="this.windowHeight * 0.68" 
                    :header="dataList.headerGrid11" 
                    sel_procedure="LG_SEL_9020OTM080_01_1" 
                    :filter_paras="[
                                  dtMFrom,
                                  dtMTo,
                                  common.txtCustomerPK,
                                  common.txtItemPK,
                                  common.lstCompany,
                                  common.lstOrderType2,
                                  common.lstWorkProcess,
                                  common.lstLine
                                  ]"  
                    @onRowPrepared = "onRowPreparedGrid11"
                    />                     
                </v-col>             
              </v-row>
            </v-card>
          </v-col>
          <v-col :cols="this.width12" class="pt-0">    
            <v-card class="pt-0">
              <v-row align="center" justify="space-between" class="pt-0">             
                <v-col :cols="12" class="pl-5 pt-0">
                    <i> <b> {{$t('loss_time')}}</b> </i>    
                </v-col>
              </v-row>
              
              <v-row align="center" justify="space-between" class="pt-0">              
                <v-col cols="12" class="pt-0">
                  <DataGridView ref="grdDetail12" 
                    column-resizing-mode="widget" 
                    :auto_load="false" select_mode="MultipleHideBox" 
                    :max_height="this.windowHeight * 0.68" 
                    :header="dataList.headerGrid12" 
                    sel_procedure="LG_SEL_9020OTM080_01_2" 
                    :filter_paras="[
                                  dtMFrom,
                                  dtMTo,
                                  common.txtCustomerPK,
                                  common.txtItemPK,
                                  common.lstCompany,
                                  common.lstOrderType2,
                                  common.lstWorkProcess,
                                  common.lstLine
                                  ]"  
                    @onRowPrepared = "onRowPreparedGrid12"
                    />                     
                </v-col>
              </v-row>
            </v-card>
          </v-col>
        </v-row>      
      </BaseTab>
      <BaseTab :name="$t('tab_weekly')">
            <v-row align="center" justify="space-between" class="pt-1">
              <v-col md="1" class="pt-0">
                <BaseSelect
                  :label="$t('from_week')"
                  v-model="dtWFrom"
                  :lstData="dataList.lstWeek01"
                  item-text="TEXT"
                  item-value="PK"                   
                />                
              </v-col>             
              <v-col cols="1" class="pt-0">              
                <BaseDatePicker v-model="dtYFrom" year default :label="$t('from_year')"></BaseDatePicker>                                       
              </v-col>
              <v-col md="1" class="pt-0">
                <BaseSelect
                  :label="$t('to_week')"
                  v-model="dtWTo"
                  :lstData="dataList.lstWeek02"
                  item-text="TEXT"
                  item-value="PK"                   
                />                
              </v-col> 
              <v-col cols="1" class="pt-0">
                <BaseDatePicker v-model="dtYTo" year default :label="$t('to_year')"></BaseDatePicker>
              </v-col>
              <v-col cols="1" class="pt-0">
                <v-row justify="end" class="mr-1">
                  <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="OnSearch(2)"/>
                </v-row>
              </v-col>
              <v-col cols="2" class="pt-0">
                <v-row justify="center" class="mr-1">
                  <v-btn class="ma-1" icon tile :color="currentTheme"  @click="OnToggle('2', 'left')"  :disabled="isProcessing">
                    <v-icon>mdi-arrow-left-bold-circle</v-icon>
                  </v-btn>
                   <v-btn class="ma-1" icon tile :color="currentTheme"  @click="OnToggle('2', 'none')"  :disabled="isProcessing">                   
                    <v-icon>mdi-arrow-left-right-bold-outline</v-icon>
                  </v-btn>
                  <v-btn class="ma-1" icon tile :color="currentTheme"  @click="OnToggle('2', 'right')"  :disabled="isProcessing">                   
                    <v-icon>mdi-arrow-right-bold-circle</v-icon>
                  </v-btn>
                </v-row>
              </v-col>
              <v-col cols="5" class="pt-0">
                
              </v-col>
            </v-row>
        <v-row align="center" justify="space-between" class="pt-0">
          <v-col :cols="this.width21" class="pt-0">    
            <v-card class="pt-0">
              <v-row align="center" justify="space-between" class="pt-0">
                <v-col cols="12" class="pl-5 pt-0">              
                  <i> <b>{{$t('loss_time_rate')}}</b> </i>                                          
                </v-col>             
              </v-row>  
              <v-row align="center" justify="space-between" class="pt-0">
                <v-col cols="12" class="pt-0">
                  <DataGridView ref="grdDetail21" 
                    column-resizing-mode="widget" 
                    :auto_load="false" select_mode="MultipleHideBox" 
                    :max_height="this.windowHeight * 0.68" 
                    :header="dataList.headerGrid21" 
                    sel_procedure="LG_SEL_9020OTM080_02_1" 
                    :filter_paras="[
                                  dtWFrom,
                                  dtYFrom,
                                  dtWTo,
                                  dtYTo,
                                  common.txtCustomerPK,
                                  common.txtItemPK,
                                  common.lstCompany,
                                  common.lstOrderType2,
                                  common.lstWorkProcess,
                                  common.lstLine
                                  ]"  
                    @onRowPrepared = "onRowPreparedGrid21"
                    />                     
                </v-col>
              </v-row>
            </v-card>
          </v-col>
          <v-col :cols="this.width22" class="pt-0">    
            <v-card class="pt-0">
              <v-row align="center" justify="space-between" class="pt-0">             
                <v-col :cols="12" class="pl-5 pt-0">
                    <i> <b> {{$t('loss_time')}}</b> </i>    
                </v-col>
              </v-row>    
              <v-row align="center" justify="space-between" class="pt-0">
                <v-col cols="12" class="pt-0">
                  <DataGridView ref="grdDetail22" 
                    column-resizing-mode="widget" 
                    :auto_load="false" select_mode="MultipleHideBox" 
                    :max_height="this.windowHeight * 0.68" 
                    :header="dataList.headerGrid22" 
                    sel_procedure="LG_SEL_9020OTM080_02_2" 
                    :filter_paras="[
                                  dtWFrom,
                                  dtYFrom,
                                  dtWTo,
                                  dtYTo,
                                  common.txtCustomerPK,
                                  common.txtItemPK,
                                  common.lstCompany,
                                  common.lstOrderType2,
                                  common.lstWorkProcess,
                                  common.lstLine
                                  ]"  
                    @onRowPrepared = "onRowPreparedGrid22"
                    />                     
                </v-col>
              </v-row>
            </v-card>
          </v-col>
        </v-row>     
      </BaseTab>
      <BaseTab :name="$t('tab_daily')">
            <v-row align="center" justify="space-between" class="pt-0">
               <v-col cols="2" class="pt-0">              
                <BaseDatePicker v-model="dtDateFrom" start :label="$t('date_from')"></BaseDatePicker>                                        
              </v-col>
              <v-col cols="2" class="pt-0">
                <BaseDatePicker v-model="dtDateTo" default :label="$t('date_to')"></BaseDatePicker> 
              </v-col>
              <v-col cols="1" class="pt-0">
                <v-row justify="end" class="mr-1">
                  <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="OnSearch(3)"/>
                </v-row>
              </v-col>
              <v-col cols="2" class="pt-0">
                <v-row justify="center" class="mr-1">
                  <v-btn class="ma-1" icon tile :color="currentTheme"  @click="OnToggle('3', 'left')"  :disabled="isProcessing">
                    <v-icon>mdi-arrow-left-bold-circle</v-icon>
                  </v-btn>
                   <v-btn class="ma-1" icon tile :color="currentTheme"  @click="OnToggle('3', 'none')"  :disabled="isProcessing">                   
                    <v-icon>mdi-arrow-left-right-bold-outline</v-icon>
                  </v-btn>
                  <v-btn class="ma-1" icon tile :color="currentTheme"  @click="OnToggle('3', 'right')"  :disabled="isProcessing">                   
                    <v-icon>mdi-arrow-right-bold-circle</v-icon>
                  </v-btn>
                </v-row>
              </v-col>
              <v-col cols="5" class="pt-0">
                
              </v-col>
            </v-row>

        <v-row align="center" justify="space-between" class="pt-0">
          <v-col :cols="this.width31" class="pt-0">    
            <v-card class="pt-0">
              <v-row align="center" justify="space-between" class="pt-0">
                <v-col cols="12" class="pl-5 pt-0">              
                  <i> <b>{{$t('loss_time_rate')}}</b> </i>                                          
                </v-col>             
              </v-row>  
             
              <v-row align="center" justify="space-between" class="pt-0">
                <v-col cols="12" class="pt-0">
                  <DataGridView ref="grdDetail31" 
                    column-resizing-mode="widget" 
                    :auto_load="false" select_mode="MultipleHideBox" 
                    :max_height="this.windowHeight * 0.68" 
                    :header="dataList.headerGrid31" 
                    sel_procedure="LG_SEL_9020OTM080_03_1" 
                    :filter_paras="[
                                  dtDateFrom,
                                  dtDateTo,
                                  common.txtCustomerPK,
                                  common.txtItemPK,
                                  common.lstCompany,
                                  common.lstOrderType2,
                                  common.lstWorkProcess,
                                  common.lstLine
                                  ]"  
                    @onRowPrepared = "onRowPreparedGrid31"
                    />                     
                </v-col>
              </v-row>
            </v-card>
          </v-col>
          <v-col :cols="this.width32" class="pt-0">    
            <v-card class="pt-0">
              <v-row align="center" justify="space-between" class="pt-0">             
                <v-col :cols="12" class="pl-5 pt-0">
                    <i> <b> {{$t('loss_time')}}</b> </i>    
                </v-col>
              </v-row>    
              <v-row align="center" justify="space-between" class="pt-0">
                <v-col cols="12" class="pt-0">
                  <DataGridView ref="grdDetail32" 
                    column-resizing-mode="widget" 
                    :auto_load="false" select_mode="MultipleHideBox" 
                    :max_height="this.windowHeight * 0.68" 
                    :header="dataList.headerGrid32" 
                    sel_procedure="LG_SEL_9020OTM080_03_2" 
                    :filter_paras="[
                                  dtDateFrom,
                                  dtDateTo,
                                  common.txtCustomerPK,
                                  common.txtItemPK,
                                  common.lstCompany,
                                  common.lstOrderType2,
                                  common.lstWorkProcess,
                                  common.lstLine
                                  ]"  
                    @onRowPrepared = "onRowPreparedGrid32"
                    />                     
                </v-col>
              </v-row>
             </v-card>
          </v-col>
        </v-row>    
      </BaseTab>
    </BaseTabs>            
    <confirm-dialog ref="confirmDialog" @onConfirm="OnSearch('btnAgreeCF')"></confirm-dialog>
    <alert-dialog ref="alertDialog"></alert-dialog>
    <partner-dialog ref="refCustomer" @callBackData="callBackPartner" />
    <itemdialog ref="refItemDialog" @callBackData="callBackItem" />
  </v-container>
</template>

<script>

import ConfirmDialog from "@/components/dialog/ConfirmDialog";
import AlertDialog from "@/components/dialog/AlertDialog";
import PartnerDialog from '@/components/dialog/OTMPartnerDialog_v2';
import itemdialog from '@/pages/90/20/9020OTM070_POP_ITEM';
export default {
  layout: "default",
  middleware: "user",
  
  components: {
    ConfirmDialog,
    AlertDialog,
    'partner-dialog' : PartnerDialog,
    itemdialog
  },
  data: () => ({
    width11: 6,
    width12: 6,
    width21: 6,
    width22: 6,
    width31: 6,
    width32: 6,
    isBegin: 1,
    dtMFrom:  "" ,
    dtMTo: "",
    dtDateFrom:"",
    dtDateTo:"",
    dtYFrom:"",
    dtYTo:"",
    dtWFrom:"",
    dtWTo:"",
    dataList: {
      headerGrid01: [],
      headerGrid11: [],
      headerGrid21: [],
      headerGrid31: [],
      headerGrid02: [],
      headerGrid12: [],
      headerGrid22: [],
      headerGrid32: [],
      lstCompany1: [], 
      lstWeek01: [],   
      lstWeek02: [],  
      lstWeekDF: [],     
      lstWorkProcess: [], 
      lstLine: [],
      lstOrderType2:[{PK: 'IN', TEXT: 'Internal'}, {PK: 'TR', TEXT: 'Tryout'}, {PK: '', TEXT: 'Select All'}]        
    },
    isShowMess: "N",
    selectedTab: "1",
    common: {    
      dtDateFrom: ""  ,
      dtDateTo: "",
      lstCompany: "",   
      txtCustomerPK: "" ,
      txtCustomerName: "",
      txtItemPK: "",
      txtItemName: "",
      lstOrderType2: "IN",
      lstWorkProcess: ""      ,
      lstLine: ""
    },

    lstHeader01:[],
    limitHeight01: 0,
    limitHeight02: 0,
    objClick: "",
    cellDblClickgrdDetail01: {}
  }),
  created() {
    /*TODO: */
   this.SYS_SEL_LIST_COMPANY([this.user.PK, '', '', '', '', 5]);
   this.GSF20_LG_SEL_WORK_PROCESS_01();
   
   this.limitHeight();
   this.initView();
   this.getWeekDF();
  },

 watch: {      
    dtYFrom(val)
    {
      if (this.isBegin === 0)
      {
        this.getWeekListFrom();
      }
    },
    dtYTo(val)
    {
      if (this.isBegin === 0)
      {
        this.getWeekListTo();
      }
    },
    "common.lstWorkProcess"(val)
    {
      if (this.isBegin === 0)
      {
        this.getLine();
      }
    }
   },
 
  mounted() {
    /*TODO: */
    this.dtMFrom = new Date().toISOString().substr(0, 4) + "01" ;
  },
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    
  },
  methods: {
    
    limitHeight() {
      this.limitHeight01 =  this.windowHeight - 250;
      this.limitHeight02 =  this.windowHeight - 250;
    },

    onPopup(obj)
    {             
        if (obj == "ITEM1")
        {
          this.$refs.refItemDialog.multiSelectMode = true;  
          //this.$refs.refItemDialog.txtCompanyPK = this.common.lstCompany ;
          this.$refs.refItemDialog.dialogIsShow = true;
        }
        if (obj == "CUSTOMER01")
        {
          this.$refs.refCustomer.dialogIsShow = true;
        }
     
    },
    onClearData(obj)
    {             
        if (obj == "ITEM1")
        {
          this.common.txtItemPK = '';
          this.common.txtItemName = '';
        }
        if (obj == "CUSTOMER01")
        {
          this.common.txtCustomerPK = '';
          this.common.txtCustomerName = '';
        }     
    },
    callBackItem(item){
      if(item){  

                this.common.txtItemPK = item[0].PK;               
                this.common.txtItemName = item[0].ITEM_CODE; 
                for( var i=1; i < item.length; i++)	  
                {
                    this.common.txtItemPK = this.common.txtItemPK + "," + item[i].PK; 
                    this.common.txtItemName = this.common.txtItemName + "," + item[i].ITEM_CODE;  	
                }
                                
                this.common.txtCustomerPK   = "";
                this.common.txtCustomerName = "";   
      }
    },
    callBackPartner(item){
      if(item){  
        this.common.txtCustomerPK = item.PK;
        this.common.txtCustomerName = item.PARTNER_ID+" - "+item.PARTNER_NAME;
      }
    },

    OnToggle(tab,id)
    {
       
      if (tab === '1')
      {
            if (id === 'left')
            {        
                this.width11 = 1;
                this.width12 = 11;
                this.$refs.grdDetail12.reFresh();
            }
            else if (id === 'right')
            {
                this.width11 = 11;
                this.width12 = 1;
                this.$refs.grdDetail11.reFresh();
            }
            else if (id === 'none')
            {
                this.width11 = 6;
                this.width12 = 6;
                this.$refs.grdDetail11.reFresh();
                this.$refs.grdDetail12.reFresh();
            }
      }
      else if (tab === '2')
      {
            if (id === 'left')
            {        
                this.width21 = 1;
                this.width22 = 11;
                this.$refs.grdDetail22.reFresh();
            }
            else if (id === 'right')
            {
                this.width21 = 11;
                this.width22 = 1;
                this.$refs.grdDetail21.reFresh();
            }
            else if (id === 'none')
            {
                this.width21 = 6;
                this.width22 = 6;
                this.$refs.grdDetail21.reFresh();
                this.$refs.grdDetail22.reFresh();
            }
      }
      else if (tab === '3')
      {
            if (id === 'left')
            {        
                this.width31 = 1;
                this.width32 = 11;
                this.$refs.grdDetail32.reFresh();
            }
            else if (id === 'right')
            {
                this.width31 = 11;
                this.width32 = 1;
                this.$refs.grdDetail31.reFresh();
            }
            else if (id === 'none')
            {
                this.width31 = 6;
                this.width32 = 6;
                this.$refs.grdDetail31.reFresh();
                this.$refs.grdDetail32.reFresh();
            }
      }

    },  
    //==============================================================================
 
    
    processHeader(id) {      
                this.dataList.headerGrid01 = [{
                    dataField: "WP_NAME",
                    caption: this.$t("process"),
                    allowEditing: false,
                    allowMerge: true,
                    bgColor: "#FFFFFF",
                    width: 120,                  
                 },         
                 {
                    dataField: "LINE_NM",
                    caption: this.$t("line"),
                    allowEditing: false,
                    allowMerge: true,
                    bgColor: "#FFF000",
                    width: 120
                 },                       
                 {
                    dataField: "NW_TYPE_NAME",
                    caption: this.$t("none_type_name"),
                    allowEditing: false,
                    width: 200,
                    fixed: true
                    
                 } ];
                this.dataList.headerGrid02 = [...this.dataList.headerGrid01];
                let fieldCaption = "";
                let fieldName = "";
                let fieldWidth = 60;                
                let next = 0;
                let i = 1;
                while (next == 0)
                {
                  try
                  {
                    fieldName = "COL" + i.toString().padStart(3, '0');                    
                    fieldCaption = this.lstHeader01[0][fieldName];    

                    if (this._hasValue(fieldCaption))
                    {
                      this.dataList.headerGrid01.push(this.pushColumn(fieldName, fieldCaption, fieldWidth, 0));                        
                      this.dataList.headerGrid02.push(this.pushColumn(fieldName, fieldCaption, fieldWidth, 2));                        
                    }
                    else
                    {
                      next = 1;
                    }
                    i = i + 1;
                  }
                  catch
                  {
                    next = 1;
                  }
                }
              this.dataList.headerGrid01.push({dataField: "ZZZZ", caption: "-", allowEditing: false});                        
              this.dataList.headerGrid02.push({dataField: "ZZZZ", caption: "-", allowEditing: false});           
              switch(id)      
              {
                case 1:
                  this.dataList.headerGrid11 = [...this.dataList.headerGrid01];
                  this.dataList.headerGrid12 = [...this.dataList.headerGrid02];
                  this.$refs.grdDetail11.reRender();  
                  this.$refs.grdDetail12.reRender();  
                  this.$refs.grdDetail11.loadData();
                  this.$refs.grdDetail12.loadData();
                break;
                case 2:
                  this.dataList.headerGrid21 = [...this.dataList.headerGrid01];
                  this.dataList.headerGrid22 = [...this.dataList.headerGrid02];
                  this.$refs.grdDetail21.reRender();  
                  this.$refs.grdDetail22.reRender();  
                  this.$refs.grdDetail21.loadData();
                  this.$refs.grdDetail22.loadData();
                break;
                case 3:
                  this.dataList.headerGrid31 = [...this.dataList.headerGrid01];
                  this.dataList.headerGrid32 = [...this.dataList.headerGrid02];
                  this.$refs.grdDetail31.reRender();  
                  this.$refs.grdDetail32.reRender();  
                  this.$refs.grdDetail31.loadData();
                  this.$refs.grdDetail32.loadData();
                break;
              }
              
      },   
    pushColumn(fieldName, fieldCaption,fieldWidth, isNumber) {
                let col;
                if (isNumber === 0)
                {
                  col = {
                        dataField: fieldName,
                        caption: fieldCaption,
                        allowEditing: false,
                        width: fieldWidth,               
                    };
                }
                else
                {
                  col = {
                        dataField: fieldName,
                        caption: fieldCaption,
                        allowEditing: false,
                         width: fieldWidth, 
                        dataType: 'number',
                        formatFloat: isNumber,                     
                    }; 
                }
                return col;
            },
   
    initView() {
                this.dataList.headerGrid01 = 
                [{
                     dataField: "WP_NAME",
                    caption: this.$t("process"),
                    allowEditing: false,
                    allowMerge: true,                    
                    width: 150
                 },   
                 {
                    dataField: "LINE_NM",
                    caption: this.$t("line"),
                    allowEditing: false,
                    allowMerge: true,                 
                    width: 120
                 },              
                 {
                    dataField: "NW_TYPE_NAME",
                    caption: this.$t("none_type_name"),
                    allowEditing: false,
                    fixed: true,  
                    width: 200             
                 },
                 {
                    dataField: "ZZZZ",
                    caption: "-",
                    allowEditing: false            
                 }
               ];
               this.dataList.headerGrid11 = [...this.dataList.headerGrid01];
               this.dataList.headerGrid21 = [...this.dataList.headerGrid01];
               this.dataList.headerGrid31 = [...this.dataList.headerGrid01];
               this.dataList.headerGrid12 = [...this.dataList.headerGrid01];
               this.dataList.headerGrid22 = [...this.dataList.headerGrid01];
               this.dataList.headerGrid32 = [...this.dataList.headerGrid01];

            },

    OnSearch(obj) {            
        this.getHeader01(obj);                      
    },
    onRowPreparedGrid11(e) {      
      this.onRowPreparedGrid_ALL(e);
    },
    onRowPreparedGrid12(e) {      
      this.onRowPreparedGrid_ALL(e);
    },
    onRowPreparedGrid21(e) {      
      this.onRowPreparedGrid_ALL(e);
    },
    onRowPreparedGrid22(e) {      
      this.onRowPreparedGrid_ALL(e);
    },
    onRowPreparedGrid31(e) {      
      this.onRowPreparedGrid_ALL(e);
    },
    onRowPreparedGrid32(e) {      
      this.onRowPreparedGrid_ALL(e);
    },
    onRowPreparedGrid_ALL(e) {      
      if(e.rowType === "data") {       
        if(e.data.ROW_ORD === 1) {
          e.rowElement.style.fontWeight = "bold"
          e.rowElement.style.background = "#FFFF00";
       
        }
        else if(e.data.ROW_ORD === 3) {
          e.rowElement.style.fontWeight = "bold"
          e.rowElement.style.background = "#FF0000";
        }
        else if(e.data.ROW_ORD === 5) {
          e.rowElement.style.fontWeight = "bold"
          e.rowElement.style.background = "#00FF00";
        }
      }  
    },
    
    onRowPreparedGrid(e) {      
      if(e.rowType === "data") {
        if(e.data.ISTOTAL === 1) {
          e.rowElement.style.fontWeight = "bold"
          e.rowElement.style.background = "#FFECD9";
        }
      }  
    },
    onRowPrepared2({ data, rowElement, rowType }) {      
      if(rowType === "data") {
        if(data.ISTOTAL === 1) {
          rowElement.style.fontWeight = "bold"
          rowElement.style.background = "#FFECD9";
        }
      }
    },
    /*NOTE: */
    async SYS_SEL_LIST_COMPANY(_param) {
      const dso = {
        type: "list",
        selpro: "GSF20_LG_GET_COMMON_LIST",
        para: _param,
      };
      this.dataList.lstCompany1 = await this._dsoCall(dso, "select", false);
      if (this.dataList.lstCompany1.length > 0) {
        this.common.lstCompany = this.dataList.lstCompany1[0]["PK"];        
      }     
    },
    /*NOTE: */
    async GSF20_LG_SEL_WORK_PROCESS_01() {
      const dso = {
        type: "list",
        selpro: "GSF20_LG_SEL_WORK_PROCESS_01",
        para: null,
      };
      this.dataList.lstWorkProcess = await this._dsoCall(dso, "select", false);
      this.dataList.lstWorkProcess.unshift({PK: "", TEXT: ""});
      this.common.lstWorkProcess = "";
      this.getLine();
      // if (this.dataList.lstWorkProcess.length > 0) {
      //   this.common.lstCompany = this.dataList.lstCompany1[0]["PK"];        
      // }     
    },
    /*NOTE: */
    async getLine() {
      const dso = {
        type: "list",
        selpro: "LG_PRO_9020OTM080_LINE",
        para: [this.common.lstWorkProcess],
      };
      this.dataList.lstLine = await this._dsoCall(dso, "select", false);
      this.dataList.lstLine.unshift({PK: "", TEXT: ""});
      this.common.lstLine  = "";
      // if (this.dataList.lstWorkProcess.length > 0) {
      //   this.common.lstCompany = this.dataList.lstCompany1[0]["PK"];        
      // }     
    },
    async getWeekListFrom() {
      const dso = {
        type: "list",
        selpro: "GSF20_LG_SEL_GET_WEEKS_BY_YEAR",
        para: [this.dtYFrom],
      };
      this.dataList.lstWeek01 = await this._dsoCall(dso, "select", false);
      if (this.dataList.lstWeek01.length > 0) {
        if (this.isBegin === 1)
        {
          this.dtWFrom =  this.dataList.lstWeekDF[0]["W_FROM"];   
          this.getWeekListTo();      
        }
        else
        {
          this.dtWFrom = this.dataList.lstWeek01[0]["PK"]; 
        }                   
      }     
    },
    async getWeekListTo() {
      const dso = {
        type: "list",
        selpro: "GSF20_LG_SEL_GET_WEEKS_BY_YEAR",
        para: [this.dtYTo],
      };
      this.dataList.lstWeek02 = await this._dsoCall(dso, "select", false);
      if (this.dataList.lstWeek02.length > 0) {
        if (this.isBegin === 1)
        {
          this.dtWTo = this.dataList.lstWeekDF[0]["W_TO"];  
          this.isBegin = 0; 
        }
        else
        {
          this.dtWTo = this.dataList.lstWeek02[0]["PK"]; 
        }
      }     
    },
    async getWeekDF() {
      const dso = {
        type: "list",
        selpro: "LG_SEL_9020OTM080_00_1",
        para: [''],
      };
      this.dataList.lstWeekDF = await this._dsoCall(dso, "select", false);
      if (this.dataList.lstWeekDF.length > 0) {
          this.dtYFrom = this.dataList.lstWeekDF[0]["Y_FROM"];
          this.dtYTo = this.dataList.lstWeekDF[0]["Y_TO"];
           this.getWeekListFrom();           
      }     
    },
    async getHeader01(obj) {
      if (obj === 1) 
      {
        const  dso = {
          type: "process",
          updpro: "LG_PRO_9020OTM080_01",
          para: [this.dtMFrom, this.dtMTo]
        };
        this.lstHeader01 = await this._dsoCall(dso, "process", false);     
        if (this.lstHeader01.length > 0)
        {
          this.processHeader(obj);
        }
      }
      else if (obj === 2) 
      {
        const dso2 = {
          type: "process",
          updpro: "LG_PRO_9020OTM080_02",
          para: [this.dtWFrom, this.dtYFrom, this.dtWTo, this.dtYTo]
        };
        this.lstHeader01 = await this._dsoCall(dso2, "process", false);     
        if (this.lstHeader01.length > 0)
        {
          this.processHeader(obj);
        }
      }
      else if (obj === 3) 
      {
        const dso3 = {
          type: "process",
          updpro: "LG_PRO_9020OTM080_03",
          para: [this.dtDateFrom, this.dtDateTo]
        };
        this.lstHeader01 = await this._dsoCall(dso3, "process", false);     
        if (this.lstHeader01.length > 0)
        {
          this.processHeader(obj);
        }
      }
         
        
    },
  
    async getCloseDate() {
      const dso = {
        type: "list",
        selpro: "LG_SEL_9020030_DATE",
        para: [this.tab01.Company]
      };
      const result = await this._dsoCall(dso, "select", false);
      if (result) {
         this.dtMFrom = result[0].FROM_MONTH;
         this.dtMTo = result[0].TO_MONTH;
         this.dtMFrom2 = result[0].MIN_MONTH;
         this.dtMTo2 = result[0].MAX_MONTH;
      }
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
