<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">
    <v-card class="pa-2 pt-0">
      <v-row align="center" justify="space-between" class="pt-2">                  
        <v-col md="4" class="pt-0">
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
        <v-col md="4" class="pt-0">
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
            :label="$t('order_type')"
            v-model="common.lstOrderType2"
            :lstData="dataList.lstOrderType2"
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
              </v-col>
              <v-col cols="5" class="pt-0">                
              </v-col>
            </v-row>
            <v-row align="center" justify="space-between" class="pt-0">
                <v-col cols="12" class="pt-0">
                  <DataGridView ref="grdDetail11" 
                    column-resizing-mode="widget" 
                    :auto_load="false" select_mode="MultipleHideBox" 
                    :max_height="this.windowHeight * 0.20" 
                    :header="dataList.headerGrid11" 
                    sel_procedure="LG_SEL_9020OTM110_01_1" 
                    :filter_paras="[
                                  execkey01,
                                  dtMFrom,
                                  dtMTo,
                                  common.txtCustomerPK,
                                  common.txtItemPK,                                  
                                  common.lstWorkProcess,
                                  common.lstOrderType2
                                  ]"  
                    />                     
                </v-col>             
            </v-row>
        <v-row align="center" justify="space-between" class="pt-0">
          <v-col cols="12" class="pt-0">    
            <v-card class="pt-0">
              <BaseTabs @tabchanged = "tabchanged1">
                <BaseTab :name="$t('defect_qty')">
              
                  <v-row align="center" justify="space-between" class="pt-0">
                    <v-col cols="12" class="pt-0">
                      <DataGridView ref="grdDetail12" 
                        column-resizing-mode="widget" 
                        :auto_load="false" select_mode="MultipleHideBox" 
                        :max_height="this.windowHeight * 0.45" 
                        :header="dataList.headerGrid12" 
                        sel_procedure="LG_SEL_9020OTM110_01_2" 
                        :filter_paras="[
                                  execkey01,
                                  dtMFrom,
                                  dtMTo,
                                  common.txtCustomerPK,
                                  common.txtItemPK,                                  
                                  common.lstWorkProcess,
                                  common.lstOrderType2
                                      ]"                        
                        @setDataSource="onAfterLoad('12')"
                        />                     
                    </v-col>             
                  </v-row>
                </BaseTab>
                <BaseTab :name="$t('defect_rate')">
                  <v-row align="center" justify="space-between" class="pt-0">              
                    <v-col cols="12" class="pt-0">
                      <DataGridView ref="grdDetail13" 
                        column-resizing-mode="widget" 
                        :auto_load="false" select_mode="MultipleHideBox" 
                        :max_height="this.windowHeight * 0.45" 
                        :header="dataList.headerGrid13" 
                        sel_procedure="LG_SEL_9020OTM110_01_3" 
                        :filter_paras="[
                                  execkey01,
                                  dtMFrom,
                                  dtMTo,
                                  common.txtCustomerPK,
                                  common.txtItemPK,                                  
                                  common.lstWorkProcess,
                                  common.lstOrderType2
                                      ]"  
                        @setDataSource="onAfterLoad('13')"
                        />                     
                    </v-col>
                  </v-row>
                </BaseTab>

                <BaseTab :name="$t('ref_rework_qty')">
              
                  <v-row align="center" justify="space-between" class="pt-0">
                    <v-col cols="12" class="pt-0">
                      <DataGridView ref="grdDetail14" 
                        column-resizing-mode="widget" 
                        :auto_load="false" select_mode="MultipleHideBox" 
                        :max_height="this.windowHeight * 0.45" 
                        :header="dataList.headerGrid12" 
                        sel_procedure="LG_SEL_9020OTM110_01_4" 
                        :filter_paras="[
                                  execkey01,
                                  dtMFrom,
                                  dtMTo,
                                  common.txtCustomerPK,
                                  common.txtItemPK,                                  
                                  common.lstWorkProcess,
                                  common.lstOrderType2
                                      ]"                        
                        @setDataSource="onAfterLoad('14')"
                        />                     
                    </v-col>             
                  </v-row>
                </BaseTab>
                <BaseTab :name="$t('ref_rework_rate')">
                  <v-row align="center" justify="space-between" class="pt-0">              
                    <v-col cols="12" class="pt-0">
                      <DataGridView ref="grdDetail15" 
                        column-resizing-mode="widget" 
                        :auto_load="false" select_mode="MultipleHideBox" 
                        :max_height="this.windowHeight * 0.45" 
                        :header="dataList.headerGrid13" 
                        sel_procedure="LG_SEL_9020OTM110_01_5" 
                        :filter_paras="[
                                  execkey01,
                                  dtMFrom,
                                  dtMTo,
                                  common.txtCustomerPK,
                                  common.txtItemPK,                                  
                                  common.lstWorkProcess,
                                  common.lstOrderType2
                                      ]"  
                        @setDataSource="onAfterLoad('15')"
                        />                     
                    </v-col>
                  </v-row>
                </BaseTab>
              </BaseTabs>  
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
               
              </v-col>
              <v-col cols="5" class="pt-0">
                
              </v-col>
            </v-row>
            <v-row align="center" justify="space-between" class="pt-0">
                <v-col cols="12" class="pt-0">
                  <DataGridView ref="grdDetail21" 
                    column-resizing-mode="widget" 
                    :auto_load="false" select_mode="MultipleHideBox" 
                    :max_height="this.windowHeight * 0.20" 
                    :header="dataList.headerGrid21" 
                    sel_procedure="LG_SEL_9020OTM110_02_1" 
                    :filter_paras="[
                                      execkey02,
                                      dtWFrom,
                                      dtYFrom,
                                      dtWTo,
                                      dtYTo,
                                      common.txtCustomerPK,
                                      common.txtItemPK,
                                      common.lstWorkProcess,
                                      common.lstOrderType2
                                  ]"  

                    />                     
                </v-col>             
            </v-row>
        <v-row align="center" justify="space-between" class="pt-0">
          <v-col cols="12" class="pt-0">    
            <v-card class="pt-0">
              <BaseTabs @tabchanged = "tabchanged2">
                <BaseTab :name="$t('defect_qty')">
              
                  <v-row align="center" justify="space-between" class="pt-0">
                    <v-col cols="12" class="pt-0">
                      <DataGridView ref="grdDetail22" 
                        column-resizing-mode="widget" 
                        :auto_load="false" select_mode="MultipleHideBox" 
                        :max_height="this.windowHeight * 0.45" 
                        :header="dataList.headerGrid22" 
                        sel_procedure="LG_SEL_9020OTM110_02_2" 
                        :filter_paras="[
                                      execkey02,
                                      dtWFrom,
                                      dtYFrom,
                                      dtWTo,
                                      dtYTo,
                                      common.txtCustomerPK,
                                      common.txtItemPK,
                                      common.lstWorkProcess,
                                      common.lstOrderType2
                                      ]"  
                        />                     
                    </v-col>             
                  </v-row>
                </BaseTab>
                <BaseTab :name="$t('defect_rate')">
                  <v-row align="center" justify="space-between" class="pt-0">
                    <v-col cols="12" class="pt-0">
                      <DataGridView ref="grdDetail23" 
                        column-resizing-mode="widget" 
                        :auto_load="false" select_mode="MultipleHideBox" 
                        :max_height="this.windowHeight * 0.45" 
                        :header="dataList.headerGrid23" 
                        sel_procedure="LG_SEL_9020OTM110_02_3" 
                        :filter_paras="[
                                      execkey02,
                                      dtWFrom,
                                      dtYFrom,
                                      dtWTo,
                                      dtYTo,
                                      common.txtCustomerPK,
                                      common.txtItemPK,
                                      common.lstWorkProcess,
                                      common.lstOrderType2
                                      ]"  
                        />                     
                    </v-col>             
                  </v-row>
                </BaseTab>
                <BaseTab :name="$t('ref_rework_qty')">
              
                  <v-row align="center" justify="space-between" class="pt-0">
                    <v-col cols="12" class="pt-0">
                      <DataGridView ref="grdDetail24" 
                        column-resizing-mode="widget" 
                        :auto_load="false" select_mode="MultipleHideBox" 
                        :max_height="this.windowHeight * 0.45" 
                        :header="dataList.headerGrid22" 
                        sel_procedure="LG_SEL_9020OTM110_02_4" 
                        :filter_paras="[
                                      execkey02,
                                      dtWFrom,
                                      dtYFrom,
                                      dtWTo,
                                      dtYTo,
                                      common.txtCustomerPK,
                                      common.txtItemPK,
                                      common.lstWorkProcess,
                                      common.lstOrderType2
                                      ]"  
                        @setDataSource="onAfterLoad('24')"              
                        />  
                                           
                    </v-col>             
                  </v-row>
                </BaseTab>
                <BaseTab :name="$t('ref_rework_rate')">
                  <v-row align="center" justify="space-between" class="pt-0">
                    <v-col cols="12" class="pt-0">
                      <DataGridView ref="grdDetail25" 
                        column-resizing-mode="widget" 
                        :auto_load="false" select_mode="MultipleHideBox" 
                        :max_height="this.windowHeight * 0.45" 
                        :header="dataList.headerGrid23" 
                        sel_procedure="LG_SEL_9020OTM110_02_5" 
                        :filter_paras="[
                                      execkey02,
                                      dtWFrom,
                                      dtYFrom,
                                      dtWTo,
                                      dtYTo,
                                      common.txtCustomerPK,
                                      common.txtItemPK,
                                      common.lstWorkProcess,
                                      common.lstOrderType2
                                      ]"  
                        />                     
                    </v-col>             
                  </v-row>
                </BaseTab>
              </BaseTabs>  

            </v-card>
          </v-col>        
        </v-row>             
      </BaseTab>
      <BaseTab :name="$t('tab_daily')">
            <v-row align="center" justify="space-between" class="pt-1">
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
              </v-col>
              <v-col cols="5" class="pt-0">
                
              </v-col>
            </v-row>
            <v-row align="center" justify="space-between" class="pt-0">
                <v-col cols="12" class="pt-0">
                  <DataGridView ref="grdDetail31" 
                    column-resizing-mode="widget" 
                    :auto_load="false" select_mode="MultipleHideBox" 
                    :max_height="this.windowHeight * 0.20" 
                    :header="dataList.headerGrid31" 
                    sel_procedure="LG_SEL_9020OTM110_03_1" 
                    :filter_paras="[
                                      execkey03,
                                      dtDateFrom,
                                      dtDateTo,
                                      common.txtCustomerPK,
                                      common.txtItemPK,    
                                      common.lstWorkProcess,
                                      common.lstOrderType2
                                  ]"  
                    />                     
                </v-col>             
            </v-row>
        <v-row align="center" justify="space-between" class="pt-0">
          <v-col cols="12" class="pt-0">    
            <v-card class="pt-0">
              <BaseTabs @tabchanged = "tabchanged3">
                <BaseTab :name="$t('defect_qty')">              
                  <v-row align="center" justify="space-between" class="pt-0">
                    <v-col cols="12" class="pt-0">
                      <DataGridView ref="grdDetail32" 
                        column-resizing-mode="widget" 
                        :auto_load="false" select_mode="MultipleHideBox" 
                        :max_height="this.windowHeight * 0.45" 
                        :header="dataList.headerGrid32" 
                        sel_procedure="LG_SEL_9020OTM110_03_2" 
                        :filter_paras="[
                                      execkey03,
                                      dtDateFrom,
                                      dtDateTo,
                                      common.txtCustomerPK,
                                      common.txtItemPK,    
                                      common.lstWorkProcess,
                                      common.lstOrderType2
                                      ]"  
                        />                     
                    </v-col>             
                  </v-row>
                </BaseTab>
                <BaseTab :name="$t('defect_rate')">
                  <v-row align="center" justify="space-between" class="pt-0">
                    <v-col cols="12" class="pt-0">
                      <DataGridView ref="grdDetail33" 
                        column-resizing-mode="widget" 
                        :auto_load="false" select_mode="MultipleHideBox" 
                        :max_height="this.windowHeight * 0.45" 
                        :header="dataList.headerGrid33" 
                        sel_procedure="LG_SEL_9020OTM110_03_3" 
                        :filter_paras="[
                                      execkey03,
                                      dtDateFrom,
                                      dtDateTo,
                                      common.txtCustomerPK,
                                      common.txtItemPK,    
                                      common.lstWorkProcess,
                                      common.lstOrderType2
                                      ]"  
                        />                     
                    </v-col>             
                  </v-row>
                </BaseTab>

                <BaseTab :name="$t('ref_rework_qty')">              
                  <v-row align="center" justify="space-between" class="pt-0">
                    <v-col cols="12" class="pt-0">
                      <DataGridView ref="grdDetail34" 
                        column-resizing-mode="widget" 
                        :auto_load="false" select_mode="MultipleHideBox" 
                        :max_height="this.windowHeight * 0.45" 
                        :header="dataList.headerGrid32" 
                        sel_procedure="LG_SEL_9020OTM110_03_4" 
                        :filter_paras="[
                                      execkey03,
                                      dtDateFrom,
                                      dtDateTo,
                                      common.txtCustomerPK,
                                      common.txtItemPK,    
                                      common.lstWorkProcess,
                                      common.lstOrderType2
                                      ]" 
                        @setDataSource="onAfterLoad('34')"                     
                        />                     
                    </v-col>             
                  </v-row>
                </BaseTab>
                <BaseTab :name="$t('ref_rework_rate')">
                  <v-row align="center" justify="space-between" class="pt-0">
                    <v-col cols="12" class="pt-0">
                      <DataGridView ref="grdDetail35" 
                        column-resizing-mode="widget" 
                        :auto_load="false" select_mode="MultipleHideBox" 
                        :max_height="this.windowHeight * 0.45" 
                        :header="dataList.headerGrid33" 
                        sel_procedure="LG_SEL_9020OTM110_03_5" 
                        :filter_paras="[
                                      execkey03,
                                      dtDateFrom,
                                      dtDateTo,
                                      common.txtCustomerPK,
                                      common.txtItemPK,    
                                      common.lstWorkProcess,
                                      common.lstOrderType2
                                      ]"  
                        />                     
                    </v-col>             
                  </v-row>
                </BaseTab>

              </BaseTabs>  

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
      headerGrid02: [],            
      headerGrid03: [],            
      headerGrid11: [],
      headerGrid12: [],
      headerGrid13: [],
      headerGrid21: [],
      headerGrid22: [],
      headerGrid23: [],
      headerGrid31: [],      
      headerGrid32: [],
      headerGrid33: [],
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
    execkey01: "",
    execkey02: "",
    execkey03: "",
    limitHeight01: 0,
    limitHeight02: 0,
    objClick: "",
    cellDblClickgrdDetail01: {}
  }),
  created() {
    /*TODO: */
   //this.SYS_SEL_LIST_COMPANY([this.user.PK, '', '', '', '', 5]);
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

    onAfterLoad(obj)
    {
       switch(obj)
       {
         case "14":
           this.$refs.grdDetail15.loadData();
           break;
         case "24":
           this.$refs.grdDetail25.loadData();
           break; 
         case "34":
           this.$refs.grdDetail135.loadData(); 
           break;    
       }
    },
    tabchanged1(val)
    {
      switch(val)
       {
         case 0:
            this.$refs.grdDetail12.reFresh();
           break;
         case 1:
            this.$refs.grdDetail13.reFresh();
           break;  
       }
    },
     tabchanged2(val)
    {
      switch(val)
       {
         case 0:
            this.$refs.grdDetail22.reFresh();
           break;
         case 1:
            this.$refs.grdDetail23.reFresh();
           break;  
       }
    },
     tabchanged3(val)
    {
      switch(val)
       {
         case 0:
            this.$refs.grdDetail32.reFresh();
           break;
         case 1:
            this.$refs.grdDetail33.reFresh();
           break;  
       }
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
    
    processHeader(id) {      
                this.dataList.headerGrid01 = [{
                     dataField: "TYPES",
                    caption: this.$t("type"),
                    allowEditing: false,
                    allowMerge: true,                    
                    width: 380
                 },                    
                 {
                    dataField: "COL000",
                    caption: this.$t("total"),
                    allowEditing: false,
                    width: 85,
                    formatFloat: 2             
                 } ];
                 this.dataList.headerGrid02 = 
                [{
                     dataField: "DATA_TYPE_NAME",
                    caption: this.$t("resul_type"),
                    allowEditing: false,
                    allowMerge: true,                    
                    width: 100
                 },   
                 {
                    dataField: "ORDERS",
                    caption: this.$t("no"),
                    allowEditing: false,               
                    width: 30
                 },              
                 {
                    dataField: "WP_NAME",
                    caption: this.$t("process"),
                    allowEditing: false,
                    width: 100             
                 },
                 {
                    dataField: "DEFECT_NAME",
                    caption: this.$t("defect_name"),
                    allowEditing: false,
                    width: 140             
                 },
                 {
                    dataField: "COL000",
                    caption: this.$t("total"),
                    allowEditing: false,
                    width: 85,
                    formatFloat: 0             
                 }                
               ];

               this.dataList.headerGrid03 = 
                [{
                     dataField: "DATA_TYPE_NAME",
                    caption: this.$t("resul_type"),
                    allowEditing: false,
                    allowMerge: true,                    
                    width: 100
                 },   
                 {
                    dataField: "ORDERS",
                    caption: this.$t("no"),
                    allowEditing: false,               
                    width: 30
                 },              
                 {
                    dataField: "WP_NAME",
                    caption: this.$t("process"),
                    allowEditing: false,
                    width: 100             
                 },
                 {
                    dataField: "DEFECT_NAME",
                    caption: this.$t("defect_name"),
                    allowEditing: false,
                    width: 140             
                 },
                 {
                    dataField: "COL000",
                    caption: this.$t("total"),
                    allowEditing: false,
                    width: 85,
                    formatFloat: 2             
                 }                
               ];
                
                let fieldCaption = "";
                let fieldName = "";
                let fieldWidth = 85;                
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
                      this.dataList.headerGrid01.push(this.pushColumn(fieldName, fieldCaption, fieldWidth, 2));                        
                      this.dataList.headerGrid02.push(this.pushColumn(fieldName, fieldCaption, fieldWidth, 0));  
                      this.dataList.headerGrid03.push(this.pushColumn(fieldName, fieldCaption, fieldWidth, 2));                         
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
              this.dataList.headerGrid03.push({dataField: "ZZZZ", caption: "-", allowEditing: false});           
              switch(id)      
              {
                case 1:
                  this.dataList.headerGrid11 = [...this.dataList.headerGrid01];
                  this.dataList.headerGrid12 = [...this.dataList.headerGrid02];
                  this.dataList.headerGrid13 = [...this.dataList.headerGrid03];
                  this.$refs.grdDetail11.reRender();  
                  this.$refs.grdDetail12.reRender();  
                  this.$refs.grdDetail13.reRender();                   
                  this.$refs.grdDetail14.reRender();    
                  this.$refs.grdDetail15.reRender();    
                break;
                case 2:
                  this.dataList.headerGrid21 = [...this.dataList.headerGrid01];
                  this.dataList.headerGrid22 = [...this.dataList.headerGrid02];
                  this.dataList.headerGrid23 = [...this.dataList.headerGrid03];
                  this.$refs.grdDetail21.reRender();  
                  this.$refs.grdDetail22.reRender();  
                  this.$refs.grdDetail23.reRender(); 
                  this.$refs.grdDetail24.reRender();    
                  this.$refs.grdDetail25.reRender();  
                break;
                case 3:
                  this.dataList.headerGrid31 = [...this.dataList.headerGrid01];
                  this.dataList.headerGrid32 = [...this.dataList.headerGrid02];
                  this.dataList.headerGrid33 = [...this.dataList.headerGrid03];
                  this.$refs.grdDetail31.reRender();  
                  this.$refs.grdDetail32.reRender();  
                  this.$refs.grdDetail33.reRender();  
                  this.$refs.grdDetail34.reRender();    
                  this.$refs.grdDetail35.reRender();  
                break;
              }
              this.onProcessData(id); 
              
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
                     dataField: "TYPES",
                    caption: this.$t("type"),
                    allowEditing: false,
                    allowMerge: true,                    
                    width: 380
                 },                    
                 {
                    dataField: "COL000",
                    caption: this.$t("total"),
                    allowEditing: false,
                    width: 85             
                 },
                 {
                    dataField: "ZZZZ",
                    caption: "-",
                    allowEditing: false            
                 }
               ];
               this.dataList.headerGrid02 = 
                [{
                     dataField: "DATA_TYPE_NAME",
                    caption: this.$t("resul_type"),
                    allowEditing: false,
                    allowMerge: true,                    
                    width: 100
                 },   
                 {
                    dataField: "ORDERS",
                    caption: this.$t("no"),
                    allowEditing: false,               
                    width: 30
                 },              
                 {
                    dataField: "WP_NAME",
                    caption: this.$t("process"),
                    allowEditing: false,
                    width: 100             
                 },
                 {
                    dataField: "DEFECT_NAME",
                    caption: this.$t("defect_name"),
                    allowEditing: false,
                    width: 140             
                 },
                 {
                    dataField: "COL000",
                    caption: this.$t("total"),
                    allowEditing: false,
                    width: 85             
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

               this.dataList.headerGrid12 = [...this.dataList.headerGrid02];
               this.dataList.headerGrid22 = [...this.dataList.headerGrid02];
               this.dataList.headerGrid32 = [...this.dataList.headerGrid02];

               this.dataList.headerGrid13 = [...this.dataList.headerGrid03];
               this.dataList.headerGrid23 = [...this.dataList.headerGrid03];
               this.dataList.headerGrid33 = [...this.dataList.headerGrid03];
            },

    OnSearch(obj) {            
        this.getHeader01(obj);                      
    },
    onRowPreparedGrid11(e) {  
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
        selpro: "LG_SEL_9020OTM110_00_1",
        para: [''],
      };
      this.dataList.lstWeekDF = await this._dsoCall(dso, "select", false);
      if (this.dataList.lstWeekDF.length > 0) {
          this.dtYFrom = this.dataList.lstWeekDF[0]["Y_FROM"];
          this.dtYTo = this.dataList.lstWeekDF[0]["Y_TO"];
           this.getWeekListFrom();           
      }     
    },
    async onProcessData(obj) {      
      if (obj === 1) 
      {
        const  dso = {
          type: "process",
          updpro: "LG_PRO_9020OTM110_01_2",
          para: [this.dtMFrom,
                 this.dtMTo,
                 this.common.txtCustomerPK,
                 this.common.txtItemPK,                                  
                 this.common.lstWorkProcess,
                 this.common.lstOrderType2
                ]
        };
        let result01 = await this._dsoCall(dso, "process", false);     
        if (result01.length > 0)
        {
          this.execkey01 = result01[0].EXECKEY;
          this.$refs.grdDetail11.loadData();
          this.$refs.grdDetail12.loadData();
          this.$refs.grdDetail13.loadData();
          this.$refs.grdDetail14.loadData();
          //this.$refs.grdDetail15.loadData();
        }
      }
      else if (obj === 2) 
      {
        const dso2 = {
          type: "process",
          updpro: "LG_PRO_9020OTM110_02_2",
          para: [
                 this.dtWFrom,
                 this.dtYFrom,
                 this.dtWTo,
                 this.dtYTo,
                 this.common.txtCustomerPK,
                 this.common.txtItemPK,                                  
                 this.common.lstWorkProcess,
                 this.common.lstOrderType2
          ]
        };
        let result02 = await this._dsoCall(dso2, "process", false);     
        if (result02.length > 0)
        {
          this.execkey02 = result02[0].EXECKEY;
          this.$refs.grdDetail21.loadData();
          this.$refs.grdDetail22.loadData();
          this.$refs.grdDetail23.loadData();
          this.$refs.grdDetail24.loadData();
          //this.$refs.grdDetail25.loadData();
        }
      }
      else if (obj === 3) 
      {
        const dso3 = {
          type: "process",
          updpro: "LG_PRO_9020OTM110_03_2",
          para: [
                 this.dtDateFrom,
                 this.dtDateTo,
                 this.common.txtCustomerPK,
                 this.common.txtItemPK,                                  
                 this.common.lstWorkProcess,
                 this.common.lstOrderType2
          ]
        };
        let result03 = await this._dsoCall(dso3, "process", false);     
        if (result03.length > 0)
        {
          this.execkey03 = result03[0].EXECKEY;
          this.$refs.grdDetail31.loadData();
          this.$refs.grdDetail32.loadData();
          this.$refs.grdDetail33.loadData();
          this.$refs.grdDetail34.loadData();
          //this.$refs.grdDetail35.loadData();
        }
      } 
    },
    async getHeader01(obj) {
      if (obj === 1) 
      {
        const  dso = {
          type: "process",
          updpro: "LG_PRO_9020OTM110_01_1",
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
          updpro: "LG_PRO_9020OTM110_02_1",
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
          updpro: "LG_PRO_9020OTM110_03_1",
          para: [this.dtDateFrom, this.dtDateTo]
        };
        this.lstHeader01 = await this._dsoCall(dso3, "process", false);     
        if (this.lstHeader01.length > 0)
        {
          this.processHeader(obj);
        }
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
