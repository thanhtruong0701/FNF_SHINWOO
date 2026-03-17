<template>
<v-container fluid class="pa-0" v-resize="onResize">
    <v-row no-gutters>
        <v-col cols="12">
            <!-- Search Panel -->
            <v-row dense align="center" justify="center" id="searchPanel">
                <v-col cols="12">
                    <v-card outlined tile> 
                        <v-row dense align="center" class="pa-3">
                                <v-col lg="1" cols="12" class="pt-2">
                                   <BaseDatePicker :label="$t('yyyy_from')" v-model="year_from" default year clea />
                                </v-col>
                                <v-col lg="1" cols="12" class="pt-2">
                                   <BaseDatePicker :label="$t('yyyy_to')" v-model="year_to" default year clea />
                                </v-col>
                                <v-col lg="1" cols="12" class="pt-2">
                                   <BaseDatePicker :label="$t('yyyymm_from')" v-model="month_from" default month clea  />
                                </v-col>
                                <v-col lg="1" cols="12" class="pt-2">
                                   <BaseDatePicker :label="$t('yyyymm_to')" v-model="month_to" default month clea />
                                </v-col>
                                <v-col lg="1" cols="12" class="pt-2">
                                   <BaseDatePicker :label="$t('yyyy_from_w')" v-model="yow_from" default year clea />
                                </v-col>

                                 <v-col lg="1" cols="12" class="pt-2">
                                   <BaseSelect :label="$t('week_from')" :lstData="weekList" item-text="TEXT" item-value="PK" v-model="week_from"  />
                                </v-col>
                                 <v-col lg="1" cols="12" class="pt-2">
                                   <BaseDatePicker :label="$t('yyyy_to_w')" v-model="yow_to" default year clea />
                                   
                                </v-col>
                                  <v-col lg="1" cols="12" class="pt-2">
                                   <BaseSelect :label="$t('week_to')" :lstData="weekList" item-text="TEXT" item-value="PK" v-model="week_to"  />
                                 
                                </v-col>
                                <v-col lg="1" cols="12" class="pt-2"> 
                                    <BaseInput :label="$t('item1')" v-model="item" />
                                </v-col>
                                <v-col lg="2" cols="12" class="pt-2"> 
                                    <BaseInput :label="$t('property1')" v-model="asset" />
                                </v-col>
                                 <v-col lg="1" cols="12" class="pt-2">
                                   <div class="d-flex justify-end">
                                    <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="search" />
                                 
                                    </div>
                                </v-col>
                              
                            </v-row> 
                    </v-card>
                </v-col>
            </v-row>
            <!-- Data Table -->
            <v-row dense align="center" justify="center">
                <v-col cols="12">
                    <DataGridView ref="dataGrid" 
                                 :header="headers"   
                                 sel_procedure="LG_SEL_9650020_1" 
                                 :filter_paras="[this.year_from,this.year_to,this.month_from,this.month_to,
                                                 this.yow_from,this.yow_to,this.week_from, this.week_to,this.item,this.asset ]" 
                                 :max_height="limitHeight" @is_process="isProcessing=$event"
                                 :fixed="true"
                                 :fixedPosition="left"
                                  />

                              
                </v-col>
            </v-row>
        </v-col>
    </v-row>

   
</v-container>
</template>

<script>
export default {
    layout: "default",
    middleware: "user",

    components: {
        PartnerDialog: () => import("@/components/dialog/PartnerDialog"),
    },
    /*############### data ######################*/
    data: () => 
    ({
        consignorName: '',
        consignorID: '',
        consignorPK: '',
        selectedCompany: null,
        companyList: [],
        selectedBiz: null,
        bizList: [],
        fromDate: '',
        toDate: '',
        headers:[],
        weekList:[],
        weekDef : [] , 
        year_from:'',
        year_to:'',
        month_from:'',
        month_to:'',
        yow_from:'',
        yow_to:'',
        week_from:'',
        week_to:'',
        item:'',
        asset:'',
    }),
    /*############### watch ######################*/
    created() {
       this.headers=[{
                      dataField: 'ASSET_CODE',
                      caption: this.$t('asset_code'),
                      width:80
                  },
                  {
                      dataField: 'ASSET_NAME',
                      caption: this.$t('asset_name'),
                      width:200
                  }

            ];
        this.getListCodes() 
    },

    /*############### mounted #######################*/
    mounted() 
    {      
        this.selectedCompany   = this.user.TCO_COMPANY_PK
        this.getListCodes() ;
        this.getweek();
      

    },  
    /*############### watch ######################*/
    watch: 
    {
      /*week_from(val)
      {
          if(val)
          {
              let seq_f = this.weekDef.WEEK - 10
              let seq_t = this.weekDef.WEEK - 1
        
              this.week_from=this.itemWeek[seq_f].PK 
              this.week_to=this.itemWeek[seq_t].PK 
              
          }
      }*/

    },
    /*############### computed ######################*/
    computed: 
    {
        user() 
        {
            return this.$store.getters["auth/user"]
        },
        /*----------------------------*/ 
        limitHeight() 
        {
            return this.formContainerHeight - 100
        },
       
    },
   /*############### methods #######################*/
    methods: 
    {
            //------------------------------------------------------------------
            async getListCodes() 
            {
                const dsoCompany = { type: "list", selpro: "sys_sel_list_company", para: [ this.user.PK ] }
                const resultCompany = await this._dsoCall(dsoCompany, "select", false);
                this.companyList = resultCompany ? resultCompany : []
                /*
                const dsoweek = { type: "list", selpro: "LG_SEL_9650020_2" }
                const resultweek = await this._dsoCall(dsoweek, "select", false);
                this.weekDef = resultweek ? resultweek : [] 
               */


              
            },
            //---------------------------------------------------------------------------
            async getweek()
            {      
                for(let i = 1 ; i < 54 ;i++)
                {
                    this.weekList.push({
                    PK: i<10?"0"+i:i,
                    TEXT:i<10?"0"+i:i
                    })
                }
            },

            //----------------------------------------------------------------------------
            search() 
            { 
                this.$refs.dataGrid.loadData();
                setTimeout(() => {
               
                    if(this.$refs.dataGrid.getDataSource().length >0)
                    {
                        var data = this.$refs.dataGrid.getDataSource()[0];
                        this.headers = [{
                                            dataField: 'ASSET_CODE',
                                            caption: this.$t('asset_code'),
                                            width:120
                                        },
                                        {
                                            dataField: 'ASSET_NAME',
                                            caption: this.$t('asset_name'),
                                            width:200,
                                            fixed:true
                                        }];
                        var obj = {};
                        //  console.log(Object.keys(data));
                        for (let index = 2; index < Object.keys(data).length -2; index++) 
                        {
                            var _dataField = Object.keys(data)[index];
                         //   console.log(_dataField)
                            obj = {
                                    dataField: _dataField,
                                    summaryType:'sum' ,formatFloat:'0',
                                    caption: this.$t(_dataField[0].toLowerCase())+_dataField.substr(1,6)
                                };

                            this.headers.push(obj);
                        
                        }
                        this.$refs.dataGrid.reRender();
                    } 
                 }, 1000);
            },
            
           
          
    }
}
</script>
