<template>
  <v-container fluid class="px-0 pt-2" v-resize="onResize">
   <v-row align="center" justify="space-between" no-gutters>
      <v-col md="12" class="d-flex align-center">
        <v-select
          :label="$t('company')"
          v-model="P_COMPANY_PK"
          :items="itemCompany_P"
          item-text="PARTNER_NAME"
          item-value="PK"
          persistent-hint
          :disabled="isProcessing"
          dense
          hide-details
          class="pr-2"
        ></v-select>
        <v-select
          :label="$t('date_type')"
          v-model="DATE_TYPE"
          :items="itemDateType"
          item-text="NAME"
          item-value="CODE"
          persistent-hint
          :disabled="isProcessing"
          dense
          hide-details
          class="pr-2"
        ></v-select>
        <v-text-field
            clearable
            dense
            hide-details
            :label="$t('customer')"
            class="pr-2"
            :disabled="isProcessing"
            v-model="P_CUSTOMER" />
        <v-text-field
            clearable
            dense
            hide-details
            :label="$t('item')"
            class="pr-2"
            :disabled="isProcessing"
            v-model="P_ITEM" />  
        <v-select
          :label="$t('ccy_convert')"
          v-model="P_CCY_CONVERT"
          :items="itemCCY"
          item-text="NAME"
          item-value="CODE"
          persistent-hint
          :disabled="isProcessing"
          dense
          hide-details
          class="pr-2"
        ></v-select>  
         <number-control :outlined="false"          
         :inputValue="P_CCY_UNIT" 
         @returnValue="P_CCY_UNIT = $event" 
         :label="$t('ccy_unit')" 
         class="pr-2"
         ></number-control>                                           

        <v-checkbox
            dense
            hide-details
            class="pr-2"
            :color="currentTheme"
            :label="$t('amt')"
            v-model="isShowAmt"
                                          
        />
        <v-checkbox
            dense
            hide-details
            class="pr-2"
            :color="currentTheme"
            :label="$t('qty')"
            v-model="isShowQty"
                                          
        />            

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
              @returnValue="P_FROM_YYYY = $event"
              type="years"
              :disabled="isProcessing"     
              class="pt-2"                    
            ></DateControl> 

             <DateControl
              :label="$t('year_to')"
              @returnValue="P_TO_YYYY = $event"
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
              :label="$t('month_from')"   
             :value="P_FROM_YYMM"    
              @returnValue="P_FROM_YYMM = $event"                           
              type="months"
              :disabled="isProcessing"                  
              class="pt-2"           
            ></DateControl> 

             <DateControl
              :label="$t('month_to')"
              :value="P_TO_YYMM"   
              @returnValue="P_TO_YYMM = $event"
              type="months"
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
    <!--  tab monthly end  -->

      <!--  tab weekly  -->
 <v-row cols="12" v-if="selectedIndex == 2">
   <v-col md="12" class="d-flex align-center">
            <DateControl
              :label="$t('year_from')"
              @returnValue="P_FROM_YYYY2 = $event"
              type="years"
              :disabled="isProcessing"     
              class="pt-2"      
            ></DateControl> 
           <v-select
              dense
              v-model="P_FROM_WEEK"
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
              @returnValue="P_TO_YYYY2 = $event"
              type="years"
              :disabled="isProcessing"     
              class="pt-2"      
            ></DateControl> 
             <v-select
              dense
              v-model="P_TO_WEEK"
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
              @returnValue="P_FROM_DATE = $event"
              :disabled="isProcessing"
              :defaultType="'startOfMonth'"
              v-if="selectedIndex == 3"
            ></DatePicker>
       <DatePicker
              :label="$t('date_to')"
             @returnValue="P_TO_DATE = $event"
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
       <span>{{$t('product_sales')}}</span> 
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
       <span>{{$t('sample_sales')}}</span> 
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
       <span>{{$t('product_vs_sample_sales')}}</span> 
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
import NumberControl from '@/components/control/NumberControl.vue';

export default {
  layout: "default",
  components: {
    DateControl,
    DatePicker,
    DataGridView,
    DxTabs,
    assetDialog,
    'number-control': NumberControl
  },

  data: () => ({    
    selectedIndex: 0,
   
      P_COMPANY_PK  : "",
      P_CUSTOMER    : "",
      P_ITEM        : "",
      P_CCY_CONVERT : "",
      P_CCY_UNIT    : "",
      P_FROM_YYYY   :new Date().getFullYear(),
      P_TO_YYYY     :new Date().getFullYear(),      
      P_SLIP_TYPE   :"",
      P_FROM_YYMM   :"",
      P_TO_YYMM     :"",
      P_FROM_DATE   :"",
      P_TO_DATE     :"",
      P_FROM_WEEK     :"",
      P_TO_WEEK     :"",
      P_FROM_YYYY2   :new Date().getFullYear(),
      P_TO_YYYY2     :new Date().getFullYear(),
      DATE_TYPE:"",       

    itemDateType:[],
    itemWeek:[],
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
     weekDef : [],
     dataListDate:[],
     dataListWeek:[],
     dataGrid1 :[],
     dataGrid2 :[],
     dataGrid3 :[],
     itemCompany_P: [],
     itemCCY:[],
     itemCCY_UNIT:[],
     isShowAmt:true,
     isShowQty:true,
     isUpdateHeader: false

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
    
    P_FROM_YYYY(val){ this.isUpdateHeader = true },
    P_TO_YYYY(val){ this.isUpdateHeader = true },  
    P_SLIP_TYPE(val){ this.isUpdateHeader = true },
    P_FROM_YYMM(val){ this.isUpdateHeader = true },
    P_TO_YYMM(val){ this.isUpdateHeader = true },
    P_FROM_DATE(val){ this.isUpdateHeader = true },
    P_TO_DATE(val){ this.isUpdateHeader = true },
    P_FROM_WEEK(val){ this.isUpdateHeader = true },
    P_TO_WEEK(val){ this.isUpdateHeader = true },
    P_FROM_YYYY2(val){ this.isUpdateHeader = true },
    P_TO_YYYY2(val){ this.isUpdateHeader = true },
    isShowAmt(vale)  
    {    
      this.onSetHeader();     
    },
    isShowQty(vale)  
    {    
      this.onSetHeader();     
    },
    selectedIndex(value)
    {
      switch(value)
      {
        case 2 :
        let seq_f = this.weekDef[0].WEEK - 10
        let seq_t = this.weekDef[0].WEEK - 1
        
        this.P_FROM_WEEK=this.itemWeek[seq_f].PK 
        this.P_TO_WEEK=this.itemWeek[seq_t].PK         
        break;    
      }      
      this.isUpdateHeader == true
      setTimeout(()=>{
        this.onSearchDaily()
      },500)
    },
    "P_CCY_CONVERT"(value){  
      let v_unit = this.itemCCY_UNIT.filter(item=>item.CODE == value)    
      if(v_unit.length > 0)
      {
        this.P_CCY_UNIT = v_unit[0].NUM_VALUE1
      }
    }
  },

  methods: {
 
   async bodyInnit()
    {      
      
      const promises = [      
        this.weekDef = await this.getDataList("LG_SEL_9650010_2")  ,
        this.itemCompany_P = await this.getDataList("LG_SEL_4070060_COMPANY",[this.user.PK]),
        this.itemCCY = await this.getDataList("LG_SEL_9020050_2",[
            "CCY",
            "",
            "",
            "",
            "",
            "",
            ""
        ]),
         this.itemCCY_UNIT = await this.getDataList("LG_SEL_9020050_2",[
            "CCY_UNIT",
            "",
            "",
            "",
            "",
            "",
            ""
        ]),
        this.itemDateType = [
          {
            CODE : "DEL",
            NAME : this.$t("delivery")
          },
          {
            CODE : "CDD",
            NAME : this.$t("cd date")
          },
          {
            CODE : "BLD",
            NAME : this.$t("bl date")
          }                    
        ]
      ];
      
      await Promise.all(promises);  
      
      if(this.itemCompany_P.length >0)
      {
        this.P_COMPANY_PK = this.itemCompany_P[0].PK
      }
      if(this.itemCCY.length >0)
      {
        this.P_CCY_CONVERT = this.itemCCY[0].CODE
      }
      for(let i = 1 ; i < 54 ;i++)
      {
        this.itemWeek.push({
          PK: i<10?"0"+i:i,
          NM:i<10?"0"+i:i
        })
      }
      
      let newDate = new Date().toISOString();

      this.P_FROM_YYMM = newDate.substr(0, 4) + "01"
      this.P_TO_YYMM = newDate.substr(0, 4) + newDate.substr(5, 2)
      this.P_FROM_DATE = this.P_TO_YYMM + "01"
      this.P_TO_DATE = this.P_TO_YYMM +  + newDate.substr(8, 2)
      this.DATE_TYPE = "DEL" 
      this.selectedIndex = 0  
      
      this.onSetHeader();            
               
    },

     openAssetDialog() {     
      this.$refs.assetDialog.dialogIsShow = true;      
    },

    mappingAsset(item) {     
      this.searchCondition.P_PROPERTY    = item[0].ASSET_NAME
      this.searchCondition.P_PROPERTY_PK = item[0].PK
    },

    async onSetHeader() {
       this.isUpdateHeader = false;
       try {             
        let header_obj =[ 
            {
                dataField: "SEQ",
                caption: this.$t("no"),
                allowEditing: false
              },
              {
                dataField: "PARTNER_NAME",
                caption: this.$t("customer"),
                allowEditing: false
              },
               {
                      dataField: "TOTAL_1",
                      caption: this.$t("total_amt"),
                      allowEditing: false,
                      visible: this.isShowAmt,
                      formatFloat: 2,
                      summaryType:'sum'
              },              
               {
                      dataField: "TOTAL_2",
                      caption: this.$t("total_qty"),
                      allowEditing: false,
                      visible: this.isShowQty,
                      formatFloat: 2,
                      summaryType:'sum'
              }                   
          ]            
        
        switch(this.selectedIndex)
          {
            case 0: /*YEARLY*/            
              for(let year = Number(this.P_FROM_YYYY) ; year <=  Number(this.P_TO_YYYY) ; year++)
              {              
                 header_obj.push(
                   {
                    dataField: year.toString() + "_1",
                    caption:  year.toString() + " Amt",
                    allowEditing: false,
                    visible: this.isShowAmt,
                    formatFloat: 2,
                    summaryType:'sum'
                    },
                     {
                    dataField: year.toString() + "_2",
                    caption: year.toString() + " Qty",
                    allowEditing: false,
                    visible: this.isShowQty,
                    formatFloat: 2,
                    summaryType:'sum'
                    }                    
                  )
              }                             
              setTimeout(()=>{           
                this.headerYearly = header_obj  
                this.$refs.grdYearly1.reRender()  
                this.$refs.grdYearly2.reRender()                                    
                this.$refs.grdYearly3.reRender()                                 
              },500);                             
              ;                                        
            break;
             case 1: /*MONTHLY*/    
             
             let y_from = Number(this.P_FROM_YYMM.substring(0,4));
             let y_to = Number(this.P_TO_YYMM.substring(0,4));
             let m_from = Number(this.P_FROM_YYMM.substring(4,6));
             let m_to = Number(this.P_TO_YYMM.substring(4,6));

             let months = (y_to - y_from) * 12 + m_to - m_from + 1;
             let mm = m_from;
             for (let i = 0; i < months; i ++)
             {
               header_obj.push(
                  {
                    dataField: y_from.toString() + "" + mm.toString().padStart(2, '0') + "_1",
                    caption: y_from.toString() + "-" + mm.toString().padStart(2, '0') + " Amt",
                    allowEditing: false,
                    formatFloat: 2,
                    visible: this.isShowAmt,
                    summaryType:'sum'
                  },                               
                  {
                    dataField: y_from.toString() + "" + mm.toString().padStart(2, '0') + "_2",
                    caption: y_from.toString() + "-" + mm.toString().padStart(2, '0') + " Qty",
                    allowEditing: false,
                    visible: this.isShowQty,
                    formatFloat: 2,
                    summaryType:'sum'
                  }     
               )        

               mm = mm + 1;
               if (mm > 12)
               {
                 mm = 1;
                 y_from = y_from + 1;

               }                                   
             }           
               setTimeout(()=>{           
                this.headerYearly = header_obj  
                this.$refs.grdYearly1.reRender() 
                this.$refs.grdYearly2.reRender()                                    
                this.$refs.grdYearly3.reRender()
              },500)    ;                              
             break;
            case 2: /*WEEKLY*/             
                this.dataListDate = await this.getDataList("LG_SEL_9020050_2",[
             "W",
             this.P_FROM_DATE ,
             this.P_TO_DATE   ,
             this.P_FROM_YYYY2 ,
             this.P_FROM_WEEK ,
             this.P_TO_YYYY2   ,
             this.P_TO_WEEK   
             ])

             this.dataListDate.forEach(element => {              
               header_obj.push(
                   {
                    dataField: element.WEEK_NUM + "_1",
                    caption: element.WEEK_NUM + " Amt",
                    allowEditing: false,
                    visible: this.isShowAmt,
                    formatFloat: 2,
                    summaryType:'sum'
                    },
                     {
                    dataField: element.WEEK_NUM + "_2",
                    caption: element.WEEK_NUM + " Qty",
                    allowEditing: false,
                    visible: this.isShowQty,
                    formatFloat: 2,
                    summaryType:'sum'
                    }                   
                  )
             });
               setTimeout(()=>{           
                this.headerYearly = header_obj  
                this.$refs.grdYearly1.reRender()   
                this.$refs.grdYearly2.reRender()                                    
                this.$refs.grdYearly3.reRender()                                  
              },500)    ;                                                
             break;     
             case 3: /*DAILY*/             
             this.dataListDate = await this.getDataList("LG_SEL_9020050_2",[
             "D",
             this.P_FROM_DATE ,
             this.P_TO_DATE   ,
             this.P_FROM_YYYY ,
             this.P_FROM_WEEK ,
             this.P_TO_YYYY   ,
             this.P_TO_WEEK   
             ])

             this.dataListDate.forEach(element => {              
               header_obj.push(
                   {
                    dataField: element.YYYYMMDD + "_1",
                    caption: element.YYYYMMDD + " Amt",
                    allowEditing: false,
                    formatFloat: 2,
                    summaryType:'sum'
                    },
                     {
                    dataField: element.YYYYMMDD + "_2",
                    caption: element.YYYYMMDD + " Qty",
                    allowEditing: false,
                    formatFloat: 2,
                    summaryType:'sum'
                    }                    
                  )
             });       
             
               setTimeout(()=>{           
                this.headerYearly = header_obj  
                this.$refs.grdYearly1.reRender()   
                this.$refs.grdYearly2.reRender()                                    
                this.$refs.grdYearly3.reRender()                                
              },500)   ;                              
             break;                          
          }  
          
         

      } catch (err) {
        console.log(err);
      }
      
    },
   
    async onSearchDaily() {
      if (this.isUpdateHeader == true)
      {
        this.onSetHeader();
      }
      try {       
        let PROCEDURE_NAME = ""
        
        switch(this.selectedIndex)
          {
            case 0: /*YEARLY*/            
                     
            PROCEDURE_NAME = "LG_SEL_9020050_V2_1_YYYY"
           this.dataGrid1 = await this.onProcess(PROCEDURE_NAME, [
                              this.P_COMPANY_PK  ,
                              this.P_CUSTOMER    ,
                              this.P_ITEM        ,
                              this.P_CCY_CONVERT ,
                              this.P_CCY_UNIT    ,
                              this.P_FROM_YYYY   ,
                              this.P_TO_YYYY     ,
                              '01',
                              this.DATE_TYPE     

                          ])                 
           this.dataGrid2 = await this.onProcess(PROCEDURE_NAME, [
                              this.P_COMPANY_PK  ,
                              this.P_CUSTOMER    ,
                              this.P_ITEM        ,
                              this.P_CCY_CONVERT ,
                              this.P_CCY_UNIT    ,
                              this.P_FROM_YYYY   ,
                              this.P_TO_YYYY     ,
                              '02',
                              this.DATE_TYPE     

                          ])        

           this.dataGrid3 = await this.onProcess(PROCEDURE_NAME, [
                              this.P_COMPANY_PK  ,
                              this.P_CUSTOMER    ,
                              this.P_ITEM        ,
                              this.P_CCY_CONVERT ,
                              this.P_CCY_UNIT    ,
                              this.P_FROM_YYYY   ,
                              this.P_TO_YYYY     ,
                              '03',
                              this.DATE_TYPE     

                          ])                                  

         setTimeout(()=>{                             
            this.$refs.grdYearly1.setDataSource(this.dataGrid1) 
            this.$refs.grdYearly2.setDataSource(this.dataGrid2)   
            this.$refs.grdYearly3.setDataSource(this.dataGrid3)                   
          },500)              

            break;
            
            case 1: /*MONTHLY*/                    
              
              
              PROCEDURE_NAME = "LG_SEL_9020050_V2_1_YYMM"
              this.dataGrid1 = await this.onProcess(PROCEDURE_NAME, [
                              this.P_COMPANY_PK  ,
                              this.P_CUSTOMER    ,
                              this.P_ITEM        ,
                              this.P_CCY_CONVERT ,
                              this.P_CCY_UNIT    ,
                              this.P_FROM_YYMM   ,
                              this.P_TO_YYMM     ,
                              '01',
                              this.DATE_TYPE     

                          ])                 
              this.dataGrid2 = await this.onProcess(PROCEDURE_NAME, [
                              this.P_COMPANY_PK  ,
                              this.P_CUSTOMER    ,
                              this.P_ITEM        ,
                              this.P_CCY_CONVERT ,
                              this.P_CCY_UNIT    ,
                              this.P_FROM_YYMM   ,
                              this.P_TO_YYMM     ,
                              '02',
                              this.DATE_TYPE     

                          ])        

              this.dataGrid3 = await this.onProcess(PROCEDURE_NAME, [
                              this.P_COMPANY_PK  ,
                              this.P_CUSTOMER    ,
                              this.P_ITEM        ,
                              this.P_CCY_CONVERT ,
                              this.P_CCY_UNIT    ,
                              this.P_FROM_YYMM   ,
                              this.P_TO_YYMM     ,
                              '03',
                              this.DATE_TYPE     

                          ])                                  

            setTimeout(()=>{                         
              this.$refs.grdYearly1.setDataSource(this.dataGrid1) 
              this.$refs.grdYearly2.setDataSource(this.dataGrid2)   
              this.$refs.grdYearly3.setDataSource(this.dataGrid3)                   
            },500)

             break;
             case 2: /*WEEKLY*/             
                        
              PROCEDURE_NAME = "LG_SEL_9020050_V2_1_WEEK"
              this.dataGrid1 = await this.onProcess(PROCEDURE_NAME, [
                              this.P_COMPANY_PK  ,
                              this.P_CUSTOMER    ,
                              this.P_ITEM        ,
                              this.P_CCY_CONVERT ,
                              this.P_CCY_UNIT    ,
                              this.P_FROM_YYYY2   ,
                              this.P_FROM_WEEK   ,
                              this.P_TO_YYYY2   ,
                              this.P_TO_WEEK     ,
                              '01',
                              this.DATE_TYPE     

                          ])                 
              this.dataGrid2 = await this.onProcess(PROCEDURE_NAME, [
                              this.P_COMPANY_PK  ,
                              this.P_CUSTOMER    ,
                              this.P_ITEM        ,
                              this.P_CCY_CONVERT ,
                              this.P_CCY_UNIT    ,
                              this.P_FROM_YYYY2   ,
                              this.P_FROM_WEEK   ,
                              this.P_TO_YYYY2   ,
                              this.P_TO_WEEK      ,
                              '02',
                              this.DATE_TYPE     

                          ])        

              this.dataGrid3 = await this.onProcess(PROCEDURE_NAME, [
                              this.P_COMPANY_PK  ,
                              this.P_CUSTOMER    ,
                              this.P_ITEM        ,
                              this.P_CCY_CONVERT ,
                              this.P_CCY_UNIT    ,
                              this.P_FROM_YYYY2   ,
                              this.P_FROM_WEEK   ,
                              this.P_TO_YYYY2   ,
                              this.P_TO_WEEK      ,
                              '03',
                              this.DATE_TYPE     

                          ])                                  

          setTimeout(()=>{                        
              this.$refs.grdYearly1.setDataSource(this.dataGrid1) 
              this.$refs.grdYearly2.setDataSource(this.dataGrid2)   
              this.$refs.grdYearly3.setDataSource(this.dataGrid3)                   
            },500)                 
             break;     
             case 3: /*DAILY*/             
             
              PROCEDURE_NAME = "LG_SEL_9020050_V2_1_DAILY"
              this.dataGrid1 = await this.onProcess(PROCEDURE_NAME, [
                              this.P_COMPANY_PK  ,
                              this.P_CUSTOMER    ,
                              this.P_ITEM        ,
                              this.P_CCY_CONVERT ,
                              this.P_CCY_UNIT    ,
                              this.P_FROM_DATE   ,
                              this.P_TO_DATE     ,
                              '01',
                              this.DATE_TYPE     

                          ])                 
              this.dataGrid2 = await this.onProcess(PROCEDURE_NAME, [
                              this.P_COMPANY_PK  ,
                              this.P_CUSTOMER    ,
                              this.P_ITEM        ,
                              this.P_CCY_CONVERT ,
                              this.P_CCY_UNIT    ,
                              this.P_FROM_DATE   ,
                              this.P_TO_DATE     ,
                              '02',
                              this.DATE_TYPE     

                          ])        

              this.dataGrid3 = await this.onProcess(PROCEDURE_NAME, [
                              this.P_COMPANY_PK  ,
                              this.P_CUSTOMER    ,
                              this.P_ITEM        ,
                              this.P_CCY_CONVERT ,
                              this.P_CCY_UNIT    ,
                              this.P_FROM_DATE   ,
                              this.P_TO_DATE     ,
                              '03',
                              this.DATE_TYPE     

                          ])                                  

              setTimeout(()=>{              
                  this.$refs.grdYearly1.setDataSource(this.dataGrid1) 
                  this.$refs.grdYearly2.setDataSource(this.dataGrid2)   
                  this.$refs.grdYearly3.setDataSource(this.dataGrid3)                   
                },500)                  
             break;                          
          }                     

      } catch (err) {
        console.log(err);
      }
      
    },


     async onSearchDaily_old() {
      try {       
        let PROCEDURE_NAME = ""
        let header_obj =[ 
            {
                dataField: "SEQ",
                caption: this.$t("no"),
                allowEditing: false
              },
              {
                dataField: "PARTNER_NAME",
                caption: this.$t("customer"),
                allowEditing: false
              },
              {
                      dataField: "TOTAL",
                      caption: this.$t("total"),
                      allowEditing: false,
                      formatFloat: 2,
                      summaryType:'sum'
              }             
          ]
        switch(this.selectedIndex)
          {
            case 0: /*YEARLY*/            
              for(let year = Number(this.P_FROM_YYYY) ; year <=  Number(this.P_TO_YYYY) ; year++)
              {              
                 header_obj.push(
                   {
                    dataField: year.toString(),
                    caption: year,
                    allowEditing: false,
                    formatFloat: 2,
                    summaryType:'sum'
                    }                  
                  )
              }                     
          PROCEDURE_NAME = "LG_SEL_9020050_V2_1_YYYY"
           this.dataGrid1 = await this.onProcess(PROCEDURE_NAME, [
                              this.P_COMPANY_PK  ,
                              this.P_CUSTOMER    ,
                              this.P_ITEM        ,
                              this.P_CCY_CONVERT ,
                              this.P_CCY_UNIT    ,
                              this.P_FROM_YYYY   ,
                              this.P_TO_YYYY     ,
                              '01',
                              this.DATE_TYPE     

                          ])                 
           this.dataGrid2 = await this.onProcess(PROCEDURE_NAME, [
                              this.P_COMPANY_PK  ,
                              this.P_CUSTOMER    ,
                              this.P_ITEM        ,
                              this.P_CCY_CONVERT ,
                              this.P_CCY_UNIT    ,
                              this.P_FROM_YYYY   ,
                              this.P_TO_YYYY     ,
                              '02',
                              this.DATE_TYPE     

                          ])        

           this.dataGrid3 = await this.onProcess(PROCEDURE_NAME, [
                              this.P_COMPANY_PK  ,
                              this.P_CUSTOMER    ,
                              this.P_ITEM        ,
                              this.P_CCY_CONVERT ,
                              this.P_CCY_UNIT    ,
                              this.P_FROM_YYYY   ,
                              this.P_TO_YYYY     ,
                              '03',
                              this.DATE_TYPE     

                          ])                                  

         setTimeout(()=>{           
            this.headerYearly = header_obj              
            this.$refs.grdYearly1.setDataSource(this.dataGrid1) 
            this.$refs.grdYearly2.setDataSource(this.dataGrid2)   
            this.$refs.grdYearly3.setDataSource(this.dataGrid3)                   
          },500)              

            break;
            
            case 1: /*MONTHLY*/                    
              let y_from = Number(this.P_FROM_YYMM.substring(0,4));
              let y_to = Number(this.P_TO_YYMM.substring(0,4));
              let m_from = Number(this.P_FROM_YYMM.substring(4,6));
              let m_to = Number(this.P_TO_YYMM.substring(4,6));

              let months = (y_to - y_from) * 12 + m_to - m_from + 1;
              let mm = m_from;
              for (let i = 0; i < months; i ++)
              {
                header_obj.push(
                    {
                      dataField: y_from.toString() + "" + mm.toString().padStart(2, '0'),
                      caption: y_from.toString() + "-" + mm.toString().padStart(2, '0') ,
                      allowEditing: false,
                      formatFloat: 2,
                      summaryType:'sum'
                    }   
                )        

                mm = mm + 1;
                if (mm > 12)
                {
                  mm = 1;
                  y_from = y_from + 1;
                }                                    
              }
            //  for(let month = Number(this.P_FROM_YYMM) ; month <=  Number(this.P_TO_YYMM) ; month++)
            //   {                
            //      header_obj.push(
            //        {
            //         dataField: month.toString(),
            //         caption: month.toString().substring(0,4) + "-" + month.toString().substring(4,6) ,
            //         allowEditing: false,
            //         formatFloat: 2,
            //         summaryType:'sum'
            //         }                  
            //       )
            //   }              
              PROCEDURE_NAME = "LG_SEL_9020050_V2_1_YYMM"
           this.dataGrid1 = await this.onProcess(PROCEDURE_NAME, [
                              this.P_COMPANY_PK  ,
                              this.P_CUSTOMER    ,
                              this.P_ITEM        ,
                              this.P_CCY_CONVERT ,
                              this.P_CCY_UNIT    ,
                              this.P_FROM_YYMM   ,
                              this.P_TO_YYMM     ,
                              '01',
                              this.DATE_TYPE     

                          ])                 
           this.dataGrid2 = await this.onProcess(PROCEDURE_NAME, [
                              this.P_COMPANY_PK  ,
                              this.P_CUSTOMER    ,
                              this.P_ITEM        ,
                              this.P_CCY_CONVERT ,
                              this.P_CCY_UNIT    ,
                              this.P_FROM_YYMM   ,
                              this.P_TO_YYMM     ,
                              '02',
                              this.DATE_TYPE     

                          ])        

           this.dataGrid3 = await this.onProcess(PROCEDURE_NAME, [
                              this.P_COMPANY_PK  ,
                              this.P_CUSTOMER    ,
                              this.P_ITEM        ,
                              this.P_CCY_CONVERT ,
                              this.P_CCY_UNIT    ,
                              this.P_FROM_YYMM   ,
                              this.P_TO_YYMM     ,
                              '03',
                              this.DATE_TYPE     

                          ])                                  

         setTimeout(()=>{           
            this.headerYearly = header_obj   
            this.$refs.grdYearly1.setDataSource(this.dataGrid1) 
            this.$refs.grdYearly2.setDataSource(this.dataGrid2)   
            this.$refs.grdYearly3.setDataSource(this.dataGrid3)                   
          },500)

             break;
             case 2: /*WEEKLY*/             
                this.dataListDate = await this.getDataList("LG_SEL_9020050_2",[
             "W",
             this.P_FROM_DATE ,
             this.P_TO_DATE   ,
             this.P_FROM_YYYY2 ,
             this.P_FROM_WEEK ,
             this.P_TO_YYYY2   ,
             this.P_TO_WEEK   
             ])

             this.dataListDate.forEach(element => {              
               header_obj.push(
                   {
                    dataField: element.WEEK_NUM,
                    caption: element.WEEK_NUM,
                    allowEditing: false,
                    formatFloat: 2,
                    summaryType:'sum'
                    }                  
                  )
             });            
              PROCEDURE_NAME = "LG_SEL_9020050_V2_1_WEEK"
           this.dataGrid1 = await this.onProcess(PROCEDURE_NAME, [
                              this.P_COMPANY_PK  ,
                              this.P_CUSTOMER    ,
                              this.P_ITEM        ,
                              this.P_CCY_CONVERT ,
                              this.P_CCY_UNIT    ,
                              this.P_FROM_YYYY2   ,
                              this.P_FROM_WEEK   ,
                              this.P_TO_YYYY2   ,
                              this.P_TO_WEEK     ,
                              '01',
                              this.DATE_TYPE     

                          ])                 
           this.dataGrid2 = await this.onProcess(PROCEDURE_NAME, [
                              this.P_COMPANY_PK  ,
                              this.P_CUSTOMER    ,
                              this.P_ITEM        ,
                              this.P_CCY_CONVERT ,
                              this.P_CCY_UNIT    ,
                              this.P_FROM_YYYY2   ,
                              this.P_FROM_WEEK   ,
                              this.P_TO_YYYY2   ,
                              this.P_TO_WEEK      ,
                              '02',
                              this.DATE_TYPE     

                          ])        

           this.dataGrid3 = await this.onProcess(PROCEDURE_NAME, [
                              this.P_COMPANY_PK  ,
                              this.P_CUSTOMER    ,
                              this.P_ITEM        ,
                              this.P_CCY_CONVERT ,
                              this.P_CCY_UNIT    ,
                              this.P_FROM_YYYY2   ,
                              this.P_FROM_WEEK   ,
                              this.P_TO_YYYY2   ,
                              this.P_TO_WEEK      ,
                              '03',
                              this.DATE_TYPE     

                          ])                                  

         setTimeout(()=>{           
            this.headerYearly = header_obj   
            this.$refs.grdYearly1.setDataSource(this.dataGrid1) 
            this.$refs.grdYearly2.setDataSource(this.dataGrid2)   
            this.$refs.grdYearly3.setDataSource(this.dataGrid3)                   
          },500)                 
             break;     
             case 3: /*DAILY*/             
             this.dataListDate = await this.getDataList("LG_SEL_9020050_2",[
             "D",
             this.P_FROM_DATE ,
             this.P_TO_DATE   ,
             this.P_FROM_YYYY ,
             this.P_FROM_WEEK ,
             this.P_TO_YYYY   ,
             this.P_TO_WEEK   
             ])

             this.dataListDate.forEach(element => {              
               header_obj.push(
                   {
                    dataField: element.YYYYMMDD,
                    caption: element.YYYYMMDD,
                    allowEditing: false,
                    formatFloat: 2,
                    summaryType:'sum'
                    }                  
                  )
             });            
              PROCEDURE_NAME = "LG_SEL_9020050_V2_1_DAILY"
           this.dataGrid1 = await this.onProcess(PROCEDURE_NAME, [
                              this.P_COMPANY_PK  ,
                              this.P_CUSTOMER    ,
                              this.P_ITEM        ,
                              this.P_CCY_CONVERT ,
                              this.P_CCY_UNIT    ,
                              this.P_FROM_DATE   ,
                              this.P_TO_DATE     ,
                              '01',
                              this.DATE_TYPE     

                          ])                 
           this.dataGrid2 = await this.onProcess(PROCEDURE_NAME, [
                              this.P_COMPANY_PK  ,
                              this.P_CUSTOMER    ,
                              this.P_ITEM        ,
                              this.P_CCY_CONVERT ,
                              this.P_CCY_UNIT    ,
                              this.P_FROM_DATE   ,
                              this.P_TO_DATE     ,
                              '02',
                              this.DATE_TYPE     

                          ])        

           this.dataGrid3 = await this.onProcess(PROCEDURE_NAME, [
                              this.P_COMPANY_PK  ,
                              this.P_CUSTOMER    ,
                              this.P_ITEM        ,
                              this.P_CCY_CONVERT ,
                              this.P_CCY_UNIT    ,
                              this.P_FROM_DATE   ,
                              this.P_TO_DATE     ,
                              '03',
                              this.DATE_TYPE     

                          ])                                  

         setTimeout(()=>{           
            this.headerYearly = header_obj   
            this.$refs.grdYearly1.setDataSource(this.dataGrid1) 
            this.$refs.grdYearly2.setDataSource(this.dataGrid2)   
            this.$refs.grdYearly3.setDataSource(this.dataGrid3)                   
          },500)                  
             break;                          
          }                     

      } catch (err) {
        console.log(err);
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
        // if (result) {
        //   this.showNotification(
        //     "success",
        //     this.$t("success"),
        //     "",
        //     10000
        //   );
        // }
        return result;
      }
    },

     onClearAsset()
    {
      this.searchCondition.P_PROPERTY    = ''
      this.searchCondition.P_PROPERTY_PK = ''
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
