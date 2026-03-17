<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">
      <v-dialog id="Detail" max-width="1200" v-model="dialogIsShow">  
        <v-card>
          <v-card-title class="headline primary-gradient white--text py-2">{{ $t('erp_wms') }}
            <v-spacer></v-spacer>
            <v-icon dark @click="dialogIsShow = false">mdi-close-thick</v-icon>
          </v-card-title>
          <v-card-text class="pa-0">
            <v-container>   

              <v-row align="center" justify="space-between" no-gutters>               
                    <v-col md="12"> 
                      <v-card class="pa-2 py-0 rounded" outlined tile>     
                        <v-row align="center" justify="space-between">                  
                          <v-col md="2"  class="pt-3">
                              <date-picker
                                      :inputValue="P_SHOW_DATE" 
                                      :label="$t('date')"
                                      @returnValue="P_SHOW_DATE = $event"                                       
                                      placeholder=" "
                                      outlined
                              ></date-picker>                                               
                          </v-col>
                          <v-col md="10"  class="pt-3">
                          </v-col>         
                        </v-row>     
                      </v-card>
                    </v-col>
              </v-row>
              <v-row align="center" justify="space-between" no-gutters>   
                <v-col md="12">                         
                  <BaseTabs :activeTab="activeTabIndex">
                    <BaseTab :name="$t('ro')">
                      <v-row align="center" justify="space-between" no-gutters>               
                        <v-col md="12">                 
                          <v-card class="pa-2 py-0 rounded" outlined tile>
                            <v-row class="pt-1" align="center" justify="space-between" >
                                <v-col md="10" class="pt-2">                       
                                </v-col>                
                                            
                                <v-col md="1" class="pt-0">
                                  <i style="color:red; ">{{$t('rows')}} : {{this.returnRows0}}  </i>    
                                </v-col>                                         
                                <v-col md="1" class="pt-0" align="right" justify="space-between">  
                                  <v-row justify="end" class="mr-1">
                                    <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClickButton('btnSearch00')"/>
                                    <BaseButton icon_type="print" :btn_text="$t('print')" :disabled="isProcessing"  @onclick="onReport" v-show="false"  />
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
                            ref="grdDetail00"                   
                            sel_procedure="CW_SEL_CS90030_0_RO"
                            upd_procedure=""
                            @setDataSource="onAfterLoad('0')"
                            select_mode="MultipleHideBox"
                            :auto_load="false"
                            :max_height="limitHeight"
                                      
                            :filter_paras="[
                                  this.P_SHOW_DATE                                
                              ]"                   
                            :update_paras="[ 
                              'PK'                       
                              ]"
                          :header="[           
                            {dataField: 'RO_NO',caption: this.$t('ro_no'), allowEditing: false },                                              
                            {dataField: 'PARTNER_NAME',caption: this.$t('consignor'), allowEditing: false },                        
                            {dataField: 'BL_NO',caption: this.$t('bl_no'), allowEditing: false },  
                            {dataField: 'TRUCK_NO',caption: this.$t('truck_no'), allowEditing: false },  
                            {dataField: 'ITEM_CODE',caption: this.$t('item_code'), allowEditing: false },  
                            {dataField: 'ITEM_NAME',caption: this.$t('item_name'), allowEditing: false },  
                            {dataField: 'UOM',caption: this.$t('uom'), allowEditing: false },  
                            {dataField: 'WEIGHT_UNIT',caption: this.$t('w_count'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM1 },  
                            {dataField: 'QTY',caption: this.$t('p_count'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2 },  
                            {dataField: 'TOTAL_WEIGHT',caption: this.$t('qty'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3 },  
                            {dataField: 'LOT_NO',caption: this.$t('lot_no'), allowEditing: false },                                                                                          
                          ]"                        
                          />
                        </v-col>
                      </v-row>
                    </BaseTab>
                    <BaseTab :name="$t('ri')">
                      <v-row align="center" justify="space-between" no-gutters>               
                        <v-col md="12">                 
                          <v-card class="pa-2 py-0 rounded" outlined tile>
                            <v-row class="pt-1" align="center" justify="space-between" >
                                <v-col md="10" class="pt-2">                       
                                </v-col>                
                                            
                                <v-col md="1" class="pt-0">
                                  <i style="color:red; ">{{$t('rows')}} : {{this.returnRows1}}  </i>    
                                </v-col>                                         
                                <v-col md="1" class="pt-0" align="right" justify="space-between">  
                                  <v-row justify="end" class="mr-1">
                                    <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClickButton('btnSearch01')"/>
                                    <BaseButton icon_type="print" :btn_text="$t('print')" :disabled="isProcessing"  @onclick="onReport" v-show="false"  />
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
                            sel_procedure="CW_SEL_CS90030_0_RI"
                            upd_procedure=""
                            @setDataSource="onAfterLoad('1')"
                            select_mode="MultipleHideBox"
                            :auto_load="false"
                            :max_height="limitHeight"
                                      
                            :filter_paras="[
                                  this.P_SHOW_DATE   
                                                            
                              ]"                   
                            :update_paras="[ 
                              'PK'                       
                              ]"
                          :header="[  
                            {dataField: 'RO_NO',caption: this.$t('ro_no'), allowEditing: false },                                              
                            {dataField: 'PARTNER_NAME',caption: this.$t('consignor'), allowEditing: false },                        
                            {dataField: 'BL_NO',caption: this.$t('bl_no'), allowEditing: false },  
                            {dataField: 'TRUCK_NO',caption: this.$t('truck_no'), allowEditing: false },  
                            {dataField: 'ITEM_CODE',caption: this.$t('item_code'), allowEditing: false },  
                            {dataField: 'ITEM_NAME',caption: this.$t('item_name'), allowEditing: false },  
                            {dataField: 'UOM',caption: this.$t('uom'), allowEditing: false },  
                            {dataField: 'WEIGHT_UNIT',caption: this.$t('w_count'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM1 },  
                            {dataField: 'QTY',caption: this.$t('p_count'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2 },  
                            {dataField: 'TOTAL_WEIGHT',caption: this.$t('qty'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3 },  
                            {dataField: 'LOT_NO',caption: this.$t('lot_no'), allowEditing: false },     

                            {dataField: 'STORAGE_TYPE',caption: this.$t('storage_type'), allowEditing: false },                                              
                            {dataField: 'LOCATION_ID',caption: this.$t('location'), allowEditing: false },                        
                            {dataField: 'PALLET_NO',caption: this.$t('pallet_no'), allowEditing: false }                                                                                                       
                          ]"                        
                          />
                        </v-col>
                      </v-row>
                    </BaseTab>
                    <BaseTab :name="$t('rr')">
                      <v-row align="center" justify="space-between" no-gutters>               
                        <v-col md="12">                 
                          <v-card class="pa-2 py-0 rounded" outlined tile>
                            <v-row class="pt-1" align="center" justify="space-between" >
                                <v-col md="10" class="pt-0">                                 
                                </v-col>           
                                            
                                <v-col md="1" class="pt-0" >
                                  <i style="color:red; ">{{$t('rows')}} : {{this.returnRows2}}  </i>    
                                </v-col>                                         
                                <v-col md="1" class="pt-0" align="right" justify="space-between">  
                                  <v-row justify="end" class="mr-1">
                                    <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClickButton('btnSearch02')"/>
                                    <BaseButton icon_type="print" :btn_text="$t('print')" :disabled="isProcessing"  @onclick="onReport" v-show="false"  />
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
                            ref="grdDetail02"                   
                            sel_procedure="CW_SEL_CS90030_0_RR"
                            upd_procedure=""
                            @setDataSource="onAfterLoad('2')"
                            select_mode="MultipleHideBox"
                            :auto_load="false"
                            :max_height="limitHeight"
                                      
                            :filter_paras="[
                                  this.P_SHOW_DATE,
                               
                              ]"                   
                            :update_paras="[ 
                              'PK'                       
                              ]"
                          :header="[           
                            {dataField: 'RO_NO',caption: this.$t('ro_no'), allowEditing: false },                                              
                            {dataField: 'PARTNER_NAME',caption: this.$t('consignor'), allowEditing: false },                        
                            {dataField: 'BL_NO',caption: this.$t('bl_no'), allowEditing: false },  
                            {dataField: 'TRUCK_NO',caption: this.$t('truck_no'), allowEditing: false },  
                            {dataField: 'ITEM_CODE',caption: this.$t('item_code'), allowEditing: false },  
                            {dataField: 'ITEM_NAME',caption: this.$t('item_name'), allowEditing: false },  
                            {dataField: 'UOM',caption: this.$t('uom'), allowEditing: false },  
                            {dataField: 'WEIGHT_UNIT',caption: this.$t('w_count'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM1 },  
                            {dataField: 'QTY',caption: this.$t('p_count'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2 },  
                            {dataField: 'TOTAL_WEIGHT',caption: this.$t('qty'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3 },  
                            {dataField: 'LOT_NO',caption: this.$t('lot_no'), allowEditing: false },     

                            {dataField: 'STORAGE_TYPE',caption: this.$t('storage_type'), allowEditing: false },                                              
                            {dataField: 'LOCATION_ID',caption: this.$t('location'), allowEditing: false },                        
                            {dataField: 'PALLET_NO',caption: this.$t('pallet_no'), allowEditing: false }        
                                                                                                      
                          ]"                     
                          />
                        </v-col>
                      </v-row>
                    </BaseTab>
                    <BaseTab :name="$t('do')">
                      <v-row align="center" justify="space-between" no-gutters>               
                        <v-col md="12">                 
                          <v-card class="pa-2 py-0 rounded" outlined tile>
                            <v-row class="pt-1" align="center" justify="space-between" >
                                <v-col md="10" class="pt-0">                                 
                                </v-col>                               
                                <v-col md="1" class="pt-0">
                                  <i style="color:red; ">{{$t('rows')}} : {{this.returnRows3}}  </i>    
                                </v-col>                                         
                                <v-col md="1" class="pt-0" align="right" justify="space-between">  
                                  <v-row justify="end" class="mr-1">
                                    <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClickButton('btnSearch03')"/>
                                    <BaseButton icon_type="print" :btn_text="$t('print')" :disabled="isProcessing"  @onclick="onReport" v-show="false"  />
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
                            ref="grdDetail03"                   
                            sel_procedure="CW_SEL_CS90030_0_DO"
                            upd_procedure=""
                            @setDataSource="onAfterLoad('3')"
                            select_mode="MultipleHideBox"
                            :auto_load="false"
                            :max_height="limitHeight"
                                      
                            :filter_paras="[
                                  this.P_SHOW_DATE
                              ]"                   
                            :update_paras="[ 
                              'PK'                       
                              ]"
                          :header="[              
                            {dataField: 'DO_NO',caption: this.$t('do_no'), allowEditing: false },                                              
                            {dataField: 'PARTNER_NAME',caption: this.$t('consignor'), allowEditing: false },                        
                            {dataField: 'BL_NO',caption: this.$t('bl_no'), allowEditing: false },  
                            {dataField: 'TRUCT_CONTAINER_NO',caption: this.$t('truck_no'), allowEditing: false },  
                            {dataField: 'ITEM_CODE',caption: this.$t('item_code'), allowEditing: false },  
                            {dataField: 'ITEM_NAME',caption: this.$t('item_name'), allowEditing: false },  
                            {dataField: 'UOM',caption: this.$t('uom'), allowEditing: false },  
                            {dataField: 'WEIGHT_UNIT',caption: this.$t('w_count'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM1 },  
                            {dataField: 'QTY',caption: this.$t('p_count'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2 },  
                            {dataField: 'TOTAL_WEIGHT',caption: this.$t('qty'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3 },  
                            {dataField: 'LOT_NO',caption: this.$t('lot_no'), allowEditing: false },                                                                           
                          ]"                     
                          />
                        </v-col>
                      </v-row>
                    </BaseTab>
                    <BaseTab :name="$t('di')">
                      <v-row align="center" justify="space-between" no-gutters>               
                        <v-col md="12">                 
                          <v-card class="pa-2 py-0 rounded" outlined tile>
                            <v-row class="pt-1" align="center" justify="space-between" >
                                <v-col md="10" class="pt-2">                                 
                                </v-col>                      
                                            
                                <v-col md="1" class="pt-0">
                                  <i style="color:red; ">{{$t('rows')}} : {{this.returnRows4}}  </i>    
                                </v-col>                                         
                                <v-col md="1" class="pt-0" align="right" justify="space-between">  
                                  <v-row justify="end" class="mr-1">
                                    <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClickButton('btnSearch04')"/>
                                    <BaseButton icon_type="print" :btn_text="$t('print')" :disabled="isProcessing"  @onclick="onReport" v-show="false"  />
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
                            ref="grdDetail04"                   
                            sel_procedure="CW_SEL_CS90030_0_DI"
                            upd_procedure=""
                            @setDataSource="onAfterLoad('3')"
                            select_mode="MultipleHideBox"
                            :auto_load="false"
                            :max_height="limitHeight"
                                      
                            :filter_paras="[
                                  this.P_SHOW_DATE
                              ]"                   
                            :update_paras="[ 
                              'PK'                       
                              ]"

                          :header="[                                                
                            {dataField: 'DO_NO',caption: this.$t('do_no'), allowEditing: false },                                              
                            {dataField: 'PARTNER_NAME',caption: this.$t('consignor'), allowEditing: false },                        
                            {dataField: 'BL_NO',caption: this.$t('bl_no'), allowEditing: false },  
                            {dataField: 'TRUCT_CONTAINER_NO',caption: this.$t('truck_no'), allowEditing: false },  
                            {dataField: 'ITEM_CODE',caption: this.$t('item_code'), allowEditing: false },  
                            {dataField: 'ITEM_NAME',caption: this.$t('item_name'), allowEditing: false },  
                            {dataField: 'UOM',caption: this.$t('uom'), allowEditing: false },  
                            {dataField: 'WEIGHT_UNIT',caption: this.$t('w_count'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM1 },  
                            {dataField: 'QTY',caption: this.$t('p_count'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2 },  
                            {dataField: 'TOTAL_WEIGHT',caption: this.$t('qty'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3 },  
                            {dataField: 'LOT_NO',caption: this.$t('lot_no'), allowEditing: false }, 

                            {dataField: 'STORAGE_TYPE',caption: this.$t('storage_type'), allowEditing: false },                                              
                            {dataField: 'LOCATION_ID',caption: this.$t('location'), allowEditing: false },                        
                            {dataField: 'PALLET_NO',caption: this.$t('pallet_no'), allowEditing: false }                                                                              
                          ]"                     
                          />
                        </v-col>
                      </v-row>
                    </BaseTab>
                    <BaseTab :name="$t('dr')">
                      <v-row align="center" justify="space-between" no-gutters>               
                        <v-col md="12">                 
                          <v-card class="pa-2 py-0 rounded" outlined tile>
                            <v-row class="pt-1" align="center" justify="space-between" >
                                <v-col md="10" class="pt-2">                                  
                                </v-col>                                                                          
                                <v-col md="1" class="pt-0" >
                                  <i style="color:red; ">{{$t('rows')}} : {{this.returnRows5}}  </i>    
                                </v-col>                                         
                                <v-col md="1" class="pt-0" align="right" justify="space-between">  
                                  <v-row justify="end" class="mr-1">
                                    <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClickButton('btnSearch05')"/>
                                    <BaseButton icon_type="print" :btn_text="$t('print')" :disabled="isProcessing"  @onclick="onReport" v-show="false"  />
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
                            ref="grdDetail05"                   
                            sel_procedure="CW_SEL_CS90030_0_DR"
                            upd_procedure=""
                            @setDataSource="onAfterLoad('4')"
                            select_mode="MultipleHideBox"
                            :auto_load="false"
                            :max_height="limitHeight"
                                      
                            :filter_paras="[
                                  this.P_SHOW_DATE                                 
                              ]"                   
                            :update_paras="[ 
                              'PK'                       
                              ]"
                          :header="[           
                            {dataField: 'DO_NO',caption: this.$t('do_no'), allowEditing: false },                                              
                            {dataField: 'PARTNER_NAME',caption: this.$t('consignor'), allowEditing: false },                        
                            {dataField: 'BL_NO',caption: this.$t('bl_no'), allowEditing: false },  
                            {dataField: 'TRUCT_CONTAINER_NO',caption: this.$t('truck_no'), allowEditing: false },  
                            {dataField: 'ITEM_CODE',caption: this.$t('item_code'), allowEditing: false },  
                            {dataField: 'ITEM_NAME',caption: this.$t('item_name'), allowEditing: false },  
                            {dataField: 'UOM',caption: this.$t('uom'), allowEditing: false },  
                            {dataField: 'WEIGHT_UNIT',caption: this.$t('w_count'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM1 },  
                            {dataField: 'QTY',caption: this.$t('p_count'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2 },  
                            {dataField: 'TOTAL_WEIGHT',caption: this.$t('qty'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3 },  
                            {dataField: 'LOT_NO',caption: this.$t('lot_no'), allowEditing: false }, 

                            {dataField: 'STORAGE_TYPE',caption: this.$t('storage_type'), allowEditing: false },                                              
                            {dataField: 'LOCATION_ID',caption: this.$t('location'), allowEditing: false },                        
                            {dataField: 'PALLET_NO',caption: this.$t('pallet_no'), allowEditing: false } 
                                                                                                      
                          ]"                     
                          />
                        </v-col>
                      </v-row>
                    </BaseTab>    
                  </BaseTabs>
                </v-col>
              </v-row>  
            </v-container>
          </v-card-text>
        </v-card>       
      </v-dialog>
  </v-container>    
</template>

<script>

import DateControlPicker from '@/components/control/DateControl';
import DatePicker from "@/components/control/DatePicker";
import PartnerDialog from '@/components/dialog/PartnerDialog';

export default {
  layout: "default",
  middleware: "user",

  components: {
    "date-picker": DatePicker,
    'date-control': DateControlPicker,
    PartnerDialog
  },
  data: () => ({
    dialogIsShow: false,
    activeTabIndex: -1,
    CustomerType: "",
    returnRows0: 0, 
    returnRows1: 0,   
    returnRows2: 0,   
    returnRows3: 0,   
    returnRows4: 0,  
    returnRows5: 0,   
    P_SHOW_DATE: "",
  
    objClick: "",
    
    cellDblClickGrdDetail: {}
  }),
  created() {
    /*TODO: */ 
    //this.SYS_SEL_LIST_COMPANY([this.user.PK]); 
  },


  watch: {   
    activeTabIndex(val){
      console.log(val);
    },
    dialogIsShow(val)
    {
      this.$nextTick(()=>{
        if (val)
      {
        try
        {
          this.onSearch();
        }
        catch
        {         
        }        
      }
      else
      {
         try
        {
          this.onClear();
        }
        catch
        {

        }
      }
      })
      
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
      return this.windowHeight * 0.5 ;
    },
    cwCommonParam() {
      return {...this.$store.getters["auth/cwCommonParam"]}
    },
  },
  methods: {

    onAfterLoad(id)
    {
      switch (id)
      {
        case '0':
          this.returnRows0 = this.$refs.grdDetail00.getDataSource().length;
          break;
        case '1':
          this.returnRows1 = this.$refs.grdDetail01.getDataSource().length;
          break;
        case '2':
          this.returnRows2 = this.$refs.grdDetail02.getDataSource().length;
          break;
        case '3':
          this.returnRows3 = this.$refs.grdDetail03.getDataSource().length;
          break;
        case '4':
          this.returnRows4 = this.$refs.grdDetail04.getDataSource().length;
          break;  
         case '5':
          this.returnRows5 = this.$refs.grdDetail05.getDataSource().length;
          break;          
      }
      
    },

    onSearch()
    {
      switch (this.activeTabIndex)
      {
        case 0:
          this.$refs.grdDetail00.loadData(); 
        break;
        case 1:
          this.$refs.grdDetail01.loadData(); 
        break;
        case 2:
          this.$refs.grdDetail02.loadData(); 
        break;
        case 3:
          this.$refs.grdDetail03.loadData(); 
        break;
        case 4:
          this.$refs.grdDetail04.loadData(); 
        break;
        case 5:
          this.$refs.grdDetail05.loadData(); 
        break;

      }
    },
    onClear()
    {
      switch (this.activeTabIndex)
      {
        case 0:
          this.$refs.grdDetail00.Clear(); 
        break;
        case 1:
          this.$refs.grdDetail01.Clear(); 
        break;
        case 2:
          this.$refs.grdDetail02.Clear(); 
        break;
        case 3:
          this.$refs.grdDetail03.Clear(); 
        break;
        case 4:
          this.$refs.grdDetail04.Clear(); 
        break;
        case 5:
          this.$refs.grdDetail05.Clear(); 
        break;

      }
    },
    onClickButton(obj) {
      switch (obj) {
        case "btnSearch00":
          this.$refs.grdDetail00.loadData();        
          break;
        case "btnSearch01":
          this.$refs.grdDetail01.loadData();        
          break;    
        case "btnSearch02":
          this.$refs.grdDetail02.loadData();        
          break; 
        case "btnSearch03":
          this.$refs.grdDetail03.loadData();        
          break;                         
        case "btnSearch04":
          this.$refs.grdDetail04.loadData();        
          break;  
        case "btnSearch05":
          this.$refs.grdDetail05.loadData();        
          break;    
            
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
