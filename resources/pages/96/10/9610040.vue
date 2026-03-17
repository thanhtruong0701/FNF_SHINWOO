<template> 
  <div id="chart-demo">
      <v-row align="center" justify="space-between" no-gutters>
      <v-col md="12" class="d-flex align-center">
        <v-select
          :label="$t('item_group')"
          v-model="dataSearch.ITEMGROUP"
          :items="itemItemGroup"
          item-text="GRP_NM"
          item-value="PK"
          persistent-hint
          :disabled="isProcessing"
          class="pr-2"          
        ></v-select>
        <v-text-field
            clearable
            dense
            hide-details
            :label="$t('item')"
            class="pr-2"
            :disabled="isProcessing"
            v-model="dataSearch.ITEM" />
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
            v-model="dataSearch.PROPERTY" />  
        <v-text-field
            clearable
            dense
            hide-details
            :label="$t('year')"
            class="pr-2"
            type="number"
            :disabled="isProcessing"
            v-model="dataSearch.YEAR" />  
       <v-btn icon tile :color="currentTheme" @click="onSearch">
          <v-icon>mdi-magnify</v-icon>
        </v-btn>          
      </v-col>      

    </v-row>
    <DxChart
      :data-source="dataList_chart"
      :customize-point="customizePoint"
      :title="$t('chart_title')"      
    >
      <DxSize :height="320"/>
      <DxValueAxis>
        <DxLabel
          :customize-text="customizeLabelText"
          :visible="true"
        />
       
      </DxValueAxis>
    
       <DxSeries
        argument-field="HMONTH"
        value-field="REQUEST"
        value.sync="stagger"    
      />
          <DxSeries
        argument-field="HMONTH"
        value-field="TOTAL_RESULT"
        type="bar"
      />

      <DxLegend :visible="false"/>
        <DxExport
            :enabled="false"
            :printing-enabled="false"
        />
      <DxLoadingIndicator :enabled="true"/>
    </DxChart> 
       <v-row no-gutters class="pb-2 pt-5">
                  <v-col md="12" class="py-0">
                    <v-card outlined tile v-resize="onResize">
                      <DxDataGrid
                        column-resizing-mode="widget"
                        :allow-column-resizing="true"
                        :data-source="dataList_grid"
                        :height="heightGrid"
                        :row-alternation-enabled="true"
                        :show-borders="true"
                        :show-row-lines="true"
                        :no-data-text="$t('no_data', 'common')"                        
                        ref="grdData"
                        :column-auto-width="true"
                        dateSerializationFormat="yyyyMMdd"
                      >
                      <DxKeyboardNavigation :edit-on-key-press="true" />
                        <DxColumn
                          data-field="HNAME"
                          :allow-editing="false"       
                          caption=""                                                
                          :allow-filtering="false" ></DxColumn>

                        <DxColumn
                          data-field="JAN"
                          :allow-editing="false"   
                          :caption="$t('jan')"                      
                          :allow-filtering="false" ></DxColumn>

                        <DxColumn
                          data-field="FEB"
                          :allow-editing="false"                         
                          :caption="$t('feb')"
                          :allow-filtering="false" ></DxColumn>

                        <DxColumn
                          data-field="MAR"
                          :allow-editing="false" 
                          :caption="$t('mar')"                        
                          :allow-filtering="false" ></DxColumn>

                        <DxColumn
                          data-field="APR"
                          :allow-editing="false"   
                          :caption="$t('apr')"                      
                          :allow-filtering="false" ></DxColumn>

                        <DxColumn
                          data-field="MAY"
                          :allow-editing="false"    
                          :caption="$t('may')"                     
                          :allow-filtering="false" ></DxColumn>

                        <DxColumn
                          data-field="JUN"
                          :allow-editing="false"     
                          :caption="$t('jun')"                    
                          :allow-filtering="false" ></DxColumn>

                        <DxColumn
                          data-field="JUL"
                          :allow-editing="false"   
                          :caption="$t('jul')"                      
                          :allow-filtering="false" ></DxColumn>

                        <DxColumn
                          data-field="AUG"
                          :allow-editing="false" 
                          :caption="$t('aug')"                        
                          :allow-filtering="false" ></DxColumn>

                        <DxColumn
                          data-field="SEP"
                          :allow-editing="false"  
                          :caption="$t('sep')"                       
                          :allow-filtering="false" ></DxColumn>

                        <DxColumn
                          data-field="OCT"
                          :allow-editing="false"        
                          :caption="$t('oct')"                 
                          :allow-filtering="false" ></DxColumn>

                        <DxColumn
                          data-field="NOV"
                          :allow-editing="false"                         
                          :caption="$t('nov')"  
                          :allow-filtering="false" ></DxColumn>

                        <DxColumn
                          data-field="DEC"
                          :allow-editing="false" 
                          :caption="$t('dec')"                        
                          :allow-filtering="false" ></DxColumn>          

                        <DxColumn
                          data-field="TOTAL"
                          :allow-editing="false"  
                          :caption="$t('total')"                   
                          :allow-filtering="false" ></DxColumn>                                                                                                                                                                              
                    
                  
                        <DxFilterRow  :visible="false"   />
                        <DxExport :enabled="false" :allow-export-selected-data="false" />
                        <DxSelection mode="single" />
                        <DxPaging :enabled="false" />
                        <DxEditing
                          mode="cell"
                          start-edit-action="dblClick"
                          :allow-updating="false"
                        />
                        <DxExport :enabled="true" :allow-export-selected-data="true" />
                      </DxDataGrid>
                    </v-card>
                  </v-col>
                </v-row>
    <assetDialog ref="assetDialog" @returnDataInfo="mappingAsset"></assetDialog>
  </div>
</template>
<script>

import DxChart, {
  DxValueAxis,
  DxLabel,
  DxLegend,
  DxExport,
  DxSeries,
  DxSize,
  DxLoadingIndicator
} from 'devextreme-vue/chart';

import DxSelectBox from 'devextreme-vue/select-box';

import DataSource from 'devextreme/data/data_source';
import CustomStore from 'devextreme/data/custom_store';
import assetDialog from "@/components/part/96/10/9610040_asset_popup";


const palette = ['#c3a2cc', '#b7b5e0', '#e48cba'];

export default {
  components: {
    DxChart,
    DxValueAxis,
    DxLabel,
    DxLegend,
    DxExport,
    DxLoadingIndicator,
    DxSeries,
    DxSize,    
    DxSelectBox,
    assetDialog
  },
  data() {
    let paletteIndex = 0;
   
     let dataList = [];  
    // const monthWeather = new DataSource({
    //   store: new CustomStore({
    //      load: () => {           
    //       dataList =   this.getDataChart();                      
    //       return  dataList         
    //     },
    //     loadMode: 'raw'
    //   }),
    //   //  filter: ['t', '>', '6'],
    //   paginate: false
    // });

    return {
           
      temperature: [],
      // monthWeather,
      paletteIndex,
      dataList_grid:[],
      dataSearch:{
        ITEMGROUP:'',
        ITEM:'',
        PROPERTY:'',
        YEAR:new Date().getFullYear(),
        PROPERTY_PK:'',
      },
      itemItemGroup: [],
      dataList_chart:[]
    };
  },

  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
  
    heightGrid() {
      switch (this.$vuetify.breakpoint.name) {
        case "lg":
          return this.windowHeight * 0.28;
          break;
        case "xl":
          return this.windowHeight * 0.45;
          break;
        default:
          return this.windowHeight * 0.5;
      }
    }    
  },

  mounted() {
    this.onFirstCall()
    //this.getDatagrid()
  },

  methods: {
   async onFirstCall() {
      const promises = [
        this.getItemGroup()       
      ];
      await Promise.all(promises);
      this.dataSearch.ITEMGROUP=this.itemItemGroup[0].PK
    },
      async getItemGroup() {
      const dso = {
        type: "list",
        selpro: "LG_SEL_9610010_ITEMGRP"
      };
      const result = await this._dsoCall(dso, "select", false);
      if (result) {
        this.itemItemGroup = result;
      } else {
        this.itemItemGroup = [];
      }
    },

    async onSearch() {
            
      const promises = [
        this.getDataChart()      
        ,this.getDatagrid()       
      ];
      await Promise.all(promises);     
    },
      async getItemGroup() {
      const dso = {
        type: "list",
        selpro: "LG_SEL_9610010_ITEMGRP"
      };
      const result = await this._dsoCall(dso, "select", false);
      if (result) {
        this.itemItemGroup = result;
      } else {
        this.itemItemGroup = [];
      }
    },

    // changeTemperature({ value }) {
    //   this.monthWeather.filter(['t', '>', value]);
    //   this.monthWeather.load();
    // },
    customizeLabelText({ valueText }) {
      // return `${valueText}${'&#176C'}`;
      return `${valueText}`;
    },
    customizePoint() {
      const color = palette[this.paletteIndex];
      this.paletteIndex = this.paletteIndex === 2 ? 0 : this.paletteIndex + 1;
      return { color };
    },

    async getDataChart() {
      const dso = {
        type: "grid",
        selpro: "LG_SEL_9610040_GRID" ,
        para:["1"
         ,this.dataSearch.ITEMGROUP 
         ,this.dataSearch.ITEM
         ,this.dataSearch.PROPERTY_PK
         ,this.dataSearch.YEAR
        ]
      };
      let result = await this._dsoCall(dso, "select", false);   
      this.dataList_chart=  result
      // return result
    },

     async getDatagrid() {
      const dso = {
        type: "grid",
        selpro: "LG_SEL_9610040_GRID" ,
        para:["2"
         ,this.dataSearch.ITEMGROUP
         ,this.dataSearch.ITEM
         ,this.dataSearch.PROPERTY_PK
         ,this.dataSearch.YEAR
        ]
      };
      this.dataList_grid = await this._dsoCall(dso, "select", false);        
    },

    openAssetDialog() {     
      this.$refs.assetDialog.dialogIsShow = true;      
    },
    mappingAsset(item) {     
      this.dataSearch.PROPERTY    = item[0].ASSET_NAME
      this.dataSearch.PROPERTY_PK = item[0].PK
    },

    onClearAsset()
    {
      this.dataSearch.PROPERTY    = ''
      this.dataSearch.PROPERTY_PK = ''
    }


  }
};
</script>
<style>
#choose-temperature {
    float: right;
}
.action {
    width: 320px;
    margin-top: 20px;
}
.label {
    padding-top: 9px;
}
</style>
