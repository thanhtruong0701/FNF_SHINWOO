<template>
  <v-container fluid class="px-0 pt-2" v-resize="onResize">
   <v-row align="center" justify="space-between" no-gutters>
      <v-col md="12" class="d-flex align-center">
        <!-- <v-select
          :label="$t('item_group')"
          v-model="searchCondition.P_ITEM_GROUP"
          :items="itemItemGroup"
          item-text="GRP_NM"
          item-value="PK"
          persistent-hint
          :disabled="isProcessing"
          class="pr-2"          
        ></v-select> -->
        <v-text-field
            clearable
            dense
            hide-details
            :label="$t('item')"
            class="pr-2"
            :disabled="isProcessing"
            v-model="searchCondition.ITEM" />
        <v-text-field            
            dense
            clearable
            hide-details
            :label="$t('property')"
             :placeholder="$t('db_open_popup')"
             @dblclick="openAssetDialog"
            class="pr-2"
            readonly
            @click:clear="onClearAsset"           
            v-model="searchCondition.P_PROPERTY" />  
    
      </v-col>      
    </v-row>
    <v-row cols="12" class="tabs-class">
      <v-col cols="12">
        <DxTabs
          :data-source="longtabs"
          :width="300"
          :selected-index.sync="selectedIndex"
        />
      </v-col>
    </v-row>

      <!--  tab yearly  -->
      <v-row align="center" justify="space-between" no-gutters v-if="selectedIndex == 0">
      <v-col md="12" class="d-flex align-center">
         <DateControl
              :label="$t('year_from')"
              @returnValue="searchCondition_Y.P_YEAR_FROM = $event"
              type="years"
              :disabled="isProcessing"     
              class="pt-2"                    
            ></DateControl> 

             <DateControl
              :label="$t('year_to')"
              @returnValue="searchCondition_Y.P_YEAR_TO = $event"
              type="years"
              :disabled="isProcessing"  
              class="pt-2"             
            ></DateControl>                               
        <v-btn
          icon
          tile
          :color="currentTheme"
          :disabled="isProcessing"
          @click="onSearchDaily"          
        >
          <v-icon>mdi-magnify</v-icon>
        </v-btn>
      </v-col>
      </v-row>
  <!--  tab yearly end  -->

    <!--  tab monthly  -->
 <v-row cols="12" v-if="selectedIndex == 1">
   <v-col md="12" class="d-flex align-center">
       <DateControl
              :label="$t('year')"
              @returnValue="searchCondition_M.P_YEAR_M = $event"
              :value="searchCondition_M.P_YEAR_M"
              type="years"
              :disabled="isProcessing"     
              class="pt-2"                    
            ></DateControl> 
         <!-- <DateControl
              :label="$t('month_from')"   
             :value="searchCondition_M.P_MONTH_FROM"    
              @returnValue="searchCondition_M.P_MONTH_FROM = $event"                           
              type="months"
              :disabled="isProcessing"                  
              class="pt-2"           
            ></DateControl> 

             <DateControl
              :label="$t('month_to')"
              @returnValue="searchCondition_M.P_MONTH_TO = $event"
              type="months"
              :disabled="isProcessing"      
              class="pt-2"         
            ></DateControl>           -->
        <v-btn
          icon
          tile
          :color="currentTheme"
          :disabled="isProcessing"
          @click="onSearchDaily"          
        >
          <v-icon>mdi-magnify</v-icon>
        </v-btn>
      </v-col>
      </v-row>
    <!--  tab monthly end  -->

      <!--  tab weekly  -->
 <v-row cols="12" v-if="selectedIndex == 2">
   <v-col md="12" class="d-flex align-center">
            <DateControl
              :label="$t('year_from')"
              @returnValue="searchCondition_W.P_YEAR_FROM = $event"
              :value="searchCondition_W.P_YEAR_FROM"
              type="years"
              :disabled="isProcessing"     
              class="pt-2"      
            ></DateControl> 
           <v-select
              dense
              v-model="searchCondition_W.P_WEEK_FROM"
              :items="itemWeek"
              :label="$t('from_week')"
              item-text="NM"
              item-value="PK"
              persistent-hint
              :disabled="isProcessing"
              class="pt-2"  
            ></v-select>
            <DateControl
              :label="$t('year_from')"
              @returnValue="searchCondition_W.P_YEAR_TO = $event"
               :value="searchCondition_W.P_YEAR_TO"
              type="years"
              :disabled="isProcessing"     
              class="pt-2"      
            ></DateControl> 
             <v-select
              dense
              v-model="searchCondition_W.P_WEEK_TO"
              :items="itemWeek"
              :label="$t('to_week')"
              item-text="NM"
              item-value="PK"
              persistent-hint
              :disabled="isProcessing"
              class="pt-2"  
            ></v-select>
        <v-btn
          icon
          tile
          :color="currentTheme"
          :disabled="isProcessing"
          @click="onSearchDaily"          
        >
          <v-icon>mdi-magnify</v-icon>
        </v-btn>
      </v-col>
      </v-row>
    <!--  tab weekly end  -->

        <!--  tab daily  -->
 <v-row cols="12" v-if="selectedIndex == 3">
   <v-col md="12" class="d-flex align-center">
     <DatePicker
              :label="$t('date_from')"
              @returnValue="searchCondition_D.P_DATE_FROM = $event"
              :disabled="isProcessing"
              :defaultType="'startOfMonth'"
              v-if="selectedIndex == 3"
            ></DatePicker>
       <DatePicker
              :label="$t('date_to')"
             @returnValue="searchCondition_D.P_DATE_TO = $event"
              :disabled="isProcessing"
              v-if="selectedIndex == 3"
            ></DatePicker>                
        <v-btn
          icon
          tile
          :color="currentTheme"
          :disabled="isProcessing"
          @click="onSearchDaily"          
        >
          <v-icon>mdi-magnify</v-icon>
        </v-btn>
      </v-col>
      </v-row>
    <!--  tab daily end  -->
  

     <v-row cols="12">
      <v-col cols="12">  
       <span>{{$t('1_operating_availablilty')}}</span> 
      </v-col>
     </v-row>
     <v-row cols="12">
      <v-col cols="12">      
        <DataGridView
          ref="grdYearly1"
          :header="this.headerYearly"    
          sel_procedure=""
          :filter_paras="[]"
          :is_allow_paste="false"
          @is_process="isProcessing = $event"       
          :max_height="heightGrid1"            
                      
        />       
      </v-col>
    </v-row>
    <v-row cols="12">
      <v-col cols="12">  
       <span>{{$t('2_frequence')}}</span> 
      </v-col>
     </v-row>
    <v-row cols="12" >
      <v-col cols="12" >      
        <DataGridView
          ref="grdYearly2"
          :header="this.headerYearly"    
          sel_procedure=""
          :filter_paras="[]"
          :is_allow_paste="false"
          @is_process="isProcessing = $event"    
          :max_height="heightGrid1"            
        />       
      </v-col>
    </v-row>
     <v-row cols="12">
      <v-col cols="12">  
       <span>{{$t('3_total down time')}}</span> 
      </v-col>
     </v-row>
    <v-row cols="12">
      <v-col cols="12">     
        <DataGridView
          ref="grdYearly3"
          :header="this.headerYearly"    
          sel_procedure=""
          :filter_paras="[]"
          :is_allow_paste="false"
          @is_process="isProcessing = $event"     
          :max_height="heightGrid1" 
          @onRowPrepared = "onRowPrepared3"  
        />       
      </v-col>
    </v-row>
    <v-row cols="12" v-show="false">
      <v-col cols="12">  
       <span>{{$t('4_mttr')}}</span> 
      </v-col>
     </v-row>    
    <!-- <v-row cols="12" v-show="false">
     <v-col cols="12">   
        <DataGridView
          ref="grdYearly4"
          :header="this.headerYearly"    
          sel_procedure=""
          :filter_paras="[]"
          :is_allow_paste="false"
          @is_process="isProcessing = $event"          
          :max_height="heightGrid1"   
               
        />       
      </v-col>
    </v-row> -->
     <v-row cols="12">
      <v-col cols="12">  
       <span>{{$t('5_mtbf')}}</span> 
      </v-col>
     </v-row>       
    <v-row cols="12">
      <v-col cols="12">   
        <DataGridView
          ref="grdYearly5"
          :header="this.headerYearly"    
          sel_procedure=""
          :filter_paras="[]"
          :is_allow_paste="false"
          @is_process="isProcessing = $event"   
          :max_height="heightGrid1"             
           @onRowPrepared = "onRowPrepared4"   
        />       
      </v-col>
    </v-row>
       <!-- <v-row cols="12">
      <v-col cols="12">  
       <span>{{$t('7_availability')}}</span> 
      </v-col>
     </v-row>      
    <v-row cols="12">
     <v-col cols="12">   
        <DataGridView
          ref="grdYearly7"
          :header="this.headerYearly"    
          sel_procedure=""
          :filter_paras="[]"
          :is_allow_paste="false"
          @is_process="isProcessing = $event"      
          :max_height="heightGrid1"            
        />       
      </v-col>
    </v-row>   -->
     <v-row cols="12">
      <v-col cols="12">  
       <span>{{$t('6_mttf')}}</span> 
      </v-col>
     </v-row>        
    <v-row cols="12">
      <v-col cols="12">        
        <DataGridView
          ref="grdYearly6"
          :header="this.headerYearly"    
          sel_procedure=""
          :filter_paras="[]"
          :is_allow_paste="false"
          @is_process="isProcessing = $event"   
          :max_height="heightGrid1"    
          @onRowPrepared = "onRowPrepared6"         
        />       
      </v-col>
    </v-row>
                    
    
  <!--  tab yearly end  -->
 <assetDialog ref="assetDialog" @returnDataInfo="mappingAsset"></assetDialog>
  </v-container>
</template>
<script>
import DateControl from "@/components/control/DateControl";
import DatePicker from "@/components/control/DatePicker";
import DataGridView from "@/components/control/DataGridView";
import DxTabs from "devextreme-vue/tabs";
import moment from "moment";
import assetDialog from "@/components/part/96/10/9610040_asset_popup";
export default {
  layout: "default",
  components: {
    DateControl,
    DatePicker,
    DataGridView,
    DxTabs,
    assetDialog
  },

  data: () => ({
    itemItemGroup: [],
    selectedIndex: 0,
    ercentage_company: 50,
    show_setting: false,
    searchCondition: {
      P_ITEM_GROUP: "",
      P_ITEM: "",
      P_PROPERTY: "",
      P_DATE_TYPE: "",
      P_FROM: "",
      P_TO: "",
      P_YEAR_F: "",
      P_YEAR_T: "",
      P_PROPERTY_PK:""
    },
    searchCondition_Y:{
      P_YEAR_FROM:new Date().getFullYear(),
      P_YEAR_TO:new Date().getFullYear(),
    },
    searchCondition_M:{
      P_MONTH_FROM: null,
      P_MONTH_TO:null,
      P_YEAR_M:null
    },

    searchCondition_W:{
      P_YEAR_FROM: null,
      P_YEAR_TO: null,
      P_WEEK_FROM: null,
      P_WEEK_TO: null
    },

    searchCondition_D:{
      P_DATE_FROM: null,
      P_DATE_TO: null
    },
    itemWeek:[],

    dataGrid1_Y: [],
    dataGrid2_Y: [],
    dataGrid3_Y: [],
    dataGrid4_Y: [],
    dataGrid5_Y: [],
    dataGrid6_Y: [],
    dataGrid7_Y: [],
    headerGrid1_Y: [],
    headerGrid2_Y: [],
    headerGrid3_Y: [],
    headerGrid4_Y: [],
    headerGrid5_Y: [],
    headerGrid6_Y: [],
    headerGrid7_Y: [],
    

    dataGrid1_D: [],
    dataGrid2_D: [],
    dataGrid3_D: [],
    dataGrid4_D: [],
    dataGrid5_D: [],
    dataGrid6_D: [],
    dataGrid7_D: [],
    headerGrid1_D: [
      {
        dataField: "NO",
        caption: "NO",
        allowEditing: false,
      },
      {
        dataField: "HDATE",
        caption: "HDATE",
        allowEditing: false,
      },
    ],

    headerWeekly: [
      {
        dataField: "NO",
        caption: "NO",
        allowEditing: false,
      },
      {
        dataField: "HDATE",
        caption: "HDATE",
        allowEditing: false,
      },
    ],
    dataGrid1_W: [],
    dataGrid2_W: [],
    dataGrid3_W: [],
    dataGrid4_W: [],
    dataGrid5_W: [],
    dataGrid6_W: [],
    dataGrid7_W: [],

    headerMonthly: [
      {
        dataField: "NO",
        caption: "NO",
        allowEditing: false,
      },
      {
        dataField: "HDATE",
        caption: "HDATE",
        allowEditing: false,
      },
    ],
	  dataGrid1_M: [],
    dataGrid2_M: [],
    dataGrid3_M: [],
    dataGrid4_M: [],
    dataGrid5_M: [],
    dataGrid6_M: [],
    dataGrid7_M: [],

    headerYearly: [
      {
        dataField: "NO",
        caption: "NO",
        allowEditing: false,
      },
      {
        dataField: "HDATE",
        caption: "HDATE",
        allowEditing: false,
      },
    ],
	  dataGrid1_Y: [],
    dataGrid2_Y: [],
    dataGrid3_Y: [],
    dataGrid4_Y: [],
    dataGrid5_Y: [],
    dataGrid6_Y: [],
    dataGrid7_Y: [],  
     weekDef : []  
  }),

  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    longtabs() {
      return [
        {
          id: 0,
          text: this.$t("yearly"),
        },
        {
          id: 1,
          text: this.$t("monthly"),
        },
        {
          id: 2,
          text: this.$t("weekly"),
        },
        {
          id: 3,
          text: this.$t("daily"),
        },
      ];
    },
     heightGrid1()
    {
      return -1
    }
  },

  created() {
        
  },
  mounted() {
   setTimeout(()=>{
     this.bodyInnit()

   },200)
    
  },
  watch: {   
    selectedIndex(value)
    {
      switch(value)
      {
        case 2 :
        let seq_f = this.weekDef[0].WEEK - 10
        let seq_t = this.weekDef[0].WEEK - 1
        
        this.searchCondition_W.P_WEEK_FROM=this.itemWeek[seq_f].PK 
        this.searchCondition_W.P_WEEK_TO=this.itemWeek[seq_t].PK 
        break;
    
      }
    },
    "searchCondition_M.P_YEAR_M"(value)
    {      
      this.searchCondition_M.P_MONTH_FROM = value + "" + "01"
      this.searchCondition_M.P_MONTH_TO = value + "" + "12"
    }
  },

  methods: {
 
   async bodyInnit()
    {      
      
      const promises = [
       this.itemItemGroup = await this.getDataList("LG_SEL_9610010_ITEMGRP"),  
        this.weekDef = await this.getDataListWeek("LG_SEL_9650010_2")      
      ];

       

      await Promise.all(promises);
      this.searchCondition.P_ITEM_GROUP=this.itemItemGroup[0].PK

      for(let i = 1 ; i < 54 ;i++)
      {
        this.itemWeek.push({
          PK: i<10?"0"+i:i,
          NM:i<10?"0"+i:i
        })
      }
      
      this.searchCondition_M.P_MONTH_FROM = new Date().toISOString().substr(0, 4) + "01"
             
      /*this.searchCondition_W.P_WEEK_FROM=this.itemWeek[0].PK
      this.searchCondition_W.P_WEEK_TO=this.itemWeek[0].PK*/
        this.searchCondition_M.P_MONTH_FROM = this.searchCondition_M.P_YEAR_M + "" + "01"
        this.searchCondition_M.P_MONTH_TO = this.searchCondition_M.P_YEAR_M + "" + "12"
    },

     openAssetDialog() {     
      this.$refs.assetDialog.dialogIsShow = true;      
    },

    mappingAsset(item) {     
      this.searchCondition.P_PROPERTY    = item[0].ASSET_NAME
      this.searchCondition.P_PROPERTY_PK = item[0].PK
    },

    async onSearchDaily() {
      try {
        
        switch(this.selectedIndex)
          {
            case 0: /*YEARLY*/   
              this.searchCondition.P_DATE_TYPE = "A";
              this.searchCondition.P_FROM = this.searchCondition_Y.P_YEAR_FROM
              this.searchCondition.P_TO = this.searchCondition_Y.P_YEAR_TO            
            break;
             case 1: /*MONTHLY*/
              this.searchCondition.P_DATE_TYPE = "B";
              this.searchCondition.P_FROM = this.searchCondition_M.P_MONTH_FROM
              this.searchCondition.P_TO = this.searchCondition_M.P_MONTH_TO               
             break;
             case 2: /*WEEKLY*/
              this.searchCondition.P_DATE_TYPE = "C";
              this.searchCondition.P_YEAR_F = this.searchCondition_W.P_YEAR_FROM
              this.searchCondition.P_FROM = this.searchCondition_W.P_WEEK_FROM      
              this.searchCondition.P_YEAR_T = this.searchCondition_W.P_YEAR_TO
              this.searchCondition.P_TO = this.searchCondition_W.P_WEEK_TO                           
             break;     
             case 3: /*DAILY*/
              this.searchCondition.P_DATE_TYPE = "D";            
              this.searchCondition.P_FROM = this.searchCondition_D.P_DATE_FROM                    
              this.searchCondition.P_TO = this.searchCondition_D.P_DATE_TO                           
             break;                          
          }
        let dataGrid = await this.onProcess("LG_SEL_9650011_1", [
          this.searchCondition.P_ITEM_GROUP,
          this.searchCondition.P_ITEM,
          this.searchCondition.P_PROPERTY_PK,
          this.searchCondition.P_DATE_TYPE,
          this.searchCondition.P_FROM,
          this.searchCondition.P_TO,
          this.searchCondition.P_YEAR_F,
          this.searchCondition.P_YEAR_T
        ]);
        

         let header_obj =[ 
            {
                dataField: "NO",
                caption: this.$t("no"),
                allowEditing: false
              },
              {
                dataField: "ASSET_CODE",
                caption: this.$t("asset_code"),
                allowEditing: false
              },
             {
                dataField: "ASSET_NAME",
                caption: this.$t("asset_name"),
                allowEditing: false
              }
          ]
          let header_obj7 =[ 
            {
                dataField: "NO",
                caption: this.$t("no"),
                allowEditing: false
              },
              {
                dataField: "ASSET_CODE",
                caption: this.$t("asset_code"),
                allowEditing: false
              },
             {
                dataField: "ASSET_NAME",
                caption: this.$t("asset_name"),
                allowEditing: false
              }
          ]
          let objtr1 = {}
          let objtr2 = {}
          let objtr3 = {}
          let objtr4 = {}
          let objtr5 = {}
          let objtr6 = {}
          let objtr7 = {}

         let data_obj1 =[]
         let data_obj2 =[]
         let data_obj3 =[]
         let data_obj4 =[]
         let data_obj5 =[]
         let data_obj6 =[]
         let data_obj7 =[]         
         let index= 0
         let ASSET_CODE_OLD = ""   
         let FLAG = "N"      
          dataGrid.forEach((element) => {
                let key = element.HDATE                
                FLAG = "N"
                if(ASSET_CODE_OLD != element.ASSET_CODE && ASSET_CODE_OLD != "")   
                {                                    
                  data_obj1.push(objtr1) 
                  data_obj2.push(objtr2)    
                  data_obj3.push(objtr3)                  
                  data_obj4.push(objtr4)                  
                  data_obj5.push(objtr5)                  
                  data_obj6.push(objtr6)                  
                  data_obj7.push(objtr7)                  

                  objtr1={}
                  objtr2={}
                  objtr3={}
                  objtr4={}
                  objtr5={}
                  objtr6={}
                  objtr7={}
                  
                  FLAG = "Y"
                  if( element.ASSET_CODE != null )
                  {
                    index++
                  }
                }
                objtr1.NO= index==0?null:index  
                objtr2.NO= index==0?null:index    
                objtr3.NO= index==0?null:index    
                objtr4.NO= index==0?null:index    
                objtr5.NO= index==0?null:index    
                objtr6.NO= index==0?null:index    
                objtr7.NO= index==0?null:index   
                objtr1.ASSET_CODE= element.ASSET_CODE   
                objtr1.ASSET_NAME= element.ASSET_NAME
                objtr1[element.HDATE]= element.OPERATING 

                objtr2.ASSET_CODE= element.ASSET_CODE   
                objtr2.ASSET_NAME= element.ASSET_NAME
                objtr2[element.HDATE]= element.FREQUENCE 

                objtr3.ASSET_CODE= element.ASSET_CODE   
                objtr3.ASSET_NAME= element.ASSET_NAME
                objtr3[element.HDATE]= element.DOWN_TIME         

                // objtr4.ASSET_CODE= element.ASSET_CODE   
                // objtr4.ASSET_NAME= element.ASSET_NAME
                // objtr4[element.HDATE]= element.MTTR  

                objtr5.ASSET_CODE= element.ASSET_CODE   
                objtr5.ASSET_NAME= element.ASSET_NAME
                objtr5[element.HDATE]= element.MTBF  

                objtr6.ASSET_CODE= element.ASSET_CODE   
                objtr6.ASSET_NAME= element.ASSET_NAME
                objtr6[element.HDATE]= element.MTTF  

                // objtr7.ASSET_CODE= element.ASSET_CODE   
                // objtr7.ASSET_NAME= element.ASSET_NAME
              //  objtr7[element.HDATE]= element.AVAILABLE                  

                ASSET_CODE_OLD = element.ASSET_CODE
           
                
                                                        
                if(element.HROW == "1"  )
                {
                    header_obj.push(
                   {
                    dataField: key,
                    caption: key,
                    allowEditing: false,
                    formatFloat: 2
                    }                  
                  )
                  // header_obj7.push(
                  //  {
                  //   dataField: key,
                  //   caption: key,
                  //   allowEditing: false,
                  //   alignment:"right"
                  //   }                  
                  // )
                }  
               
              });     
              
              if(FLAG == "N")
              {
                  data_obj1.push(objtr1) 
                  data_obj2.push(objtr2)    
                  data_obj3.push(objtr3)                  
                  // data_obj4.push(objtr4)                  
                  data_obj5.push(objtr5)                  
                  data_obj6.push(objtr6)                  
                  // data_obj7.push(objtr7)                                
              }
              setTimeout(() => {   
              data_obj1.shift()     
              this.dataGrid1_Y =data_obj1
              this.headerYearly = header_obj
              this.$refs.grdYearly1.setDataSource(this.dataGrid1_Y) 
              //   this.$refs.grdDaily1.reRender()
             },500)

            setTimeout(() => {
               data_obj2.shift()
              this.dataGrid2_Y =data_obj2
              this.headerYearly = header_obj
              this.$refs.grdYearly2.setDataSource(this.dataGrid2_Y) 
               //   this.$refs.grdDaily2.reRender()    
            },500)                  
          
            setTimeout(() => {            
              this.dataGrid3_Y =data_obj3
              this.headerYearly = header_obj
              this.$refs.grdYearly3.setDataSource(this.dataGrid3_Y)
            //  this.$refs.grdDaily3.reRender()   
            },500)    
           
            // setTimeout(() => {
            //    data_obj4.shift()
            //   this.dataGrid4_Y =data_obj4
            //   this.headerYearly = header_obj
            //   this.$refs.grdYearly4.setDataSource(this.dataGrid4_Y)
            // },500) 


            setTimeout(() => {              
              this.dataGrid5_Y =data_obj5
              this.headerYearly = header_obj
              this.$refs.grdYearly5.setDataSource(this.dataGrid5_Y)
            //  this.$refs.grdDaily5.reRender()
            },500) 
 
             setTimeout(() => {              
              this.dataGrid6_Y =data_obj6
              this.headerYearly = header_obj
              this.$refs.grdYearly6.setDataSource(this.dataGrid6_Y)
            //  this.$refs.grdDaily6.reRender()
            },500) 

          //   setTimeout(() => {
          //      data_obj7.shift()
          //     this.dataGrid7_Y =data_obj7
          //     this.headerYearly = header_obj7
          //     this.$refs.grdYearly7.setDataSource(this.dataGrid7_Y)
          //  //   this.$refs.grdDaily7.reRender()      
          //  },500)
                                              

      } catch (err) {
        console.log(err);
      }
      
    },


 async getDataListWeek(p_procedure, p_param = []) {
      let dso = {};

      if (p_param.length == 0) {
        dso = {
          type: "list",
          selpro: p_procedure,
        };
      } else {
        dso = {
          type: "list",
          selpro: p_procedure,
          para: p_param,
        };
      }

      let result = await this._dsoCall(dso, "select", false);

      if (result) {      
        return result;
      } else {
        return [];
      }
    },

    async getDataList(p_procedure, p_param = []) {
      let dso = {};

      if (p_param.length == 0) {
        dso = {
          type: "list",
          selpro: p_procedure,
        };
      } else {
        dso = {
          type: "list",
          selpro: p_procedure,
          para: p_param,
        };
      }

      let result = await this._dsoCall(dso, "select", false);

      if (result) {
        return result;
      } else {
        return [];
      }
    },

    async onProcess(p_procedure_name, param) {
      const dso = {
        type: "process",
        updpro: p_procedure_name,
        para: param,
      };
      const result = await this._dsoCall(dso, "process", false);
      if (result[0] != 0) {
        if (result) {
          this.showNotification(
            "success",
            this.$t("success"),
            "",
            10000
          );
        }
        return result;
      }
    },

     onClearAsset()
    {
      this.searchCondition.P_PROPERTY    = ''
      this.searchCondition.P_PROPERTY_PK = ''
    },
    onRowPrepared3(e)
    {    
       if(e.data.ASSET_NAME == "Average")
       {
         e.rowElement.style.fontWeight = "bold"
        e.rowElement.style.background = "#FFECD9";
       }
    },
     onRowPrepared4(e)
    {    
       if(e.data.ASSET_NAME == "Average")
       {
         e.rowElement.style.fontWeight = "bold"
        e.rowElement.style.background = "#FFECD9";
       }
    },
    onRowPrepared6(e)
    {
       if(e.data.ASSET_NAME == "Average")
       {
         e.rowElement.style.fontWeight = "bold"
        e.rowElement.style.background = "#FFECD9";
       }
    }
  },
};
</script>
<style scoped>
.tabs-class {
  border-bottom: 1px solid #1c6ea4;
}
.tabs-class div {
  padding-bottom: 0px;
}
</style>
