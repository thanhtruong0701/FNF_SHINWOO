<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">
    <v-row no-gutters>
      <v-col cols="12" class="pa-1">        
        <v-row  class="pt-0">
          <v-col cols="12">
            <v-card class="pa-2 pt-0">
              <v-row align="center" justify="space-between" class="pt-0">
                <v-col md="3" class="pt-0">
                <v-select
                    id="lstCompany1"
                    v-model="tab01.Company"
                    :label="$t('company')"
                    :items="dataList.lstCompany1"
                    item-value="PK"
                    item-text="TEXT"
                    dense
                    cache-items
                    hide-details
                />
                </v-col>               
                <v-col md="2" class="pt-0">
                  <v-select
                    v-model="tab01.po_type"
                    :label="$t('po_type')"
                    item-value="CODEKEY"
                    item-text="CODEDESC"
                    :items="dataList.lstOrderType"                  
                    dense
                    hide-details
                  />
                </v-col>
              
                <v-col md="7" class="pt-0">
                
                </v-col>            
              </v-row>
             
              <v-row no-gutters>
                <v-col cols="12">
                  <v-card class="pa-2 pt-0" >
                    <v-row no-gutters> 
                      <v-col class="px-0" md="2" align="left">
                        <b style="color:blue; ">{{$t('tab01_name')}}</b>
                      </v-col>                  
                      <v-col md="2" class="pt-0">
                        <date-control type='months' :value="dtMFrom" @returnValue="dtMFrom = $event" :label="$t('month_from')"  >
                        </date-control>
                      </v-col>  
                      <v-col md="2" class="pt-0">
                        <date-control type='months' :value="dtMTo" @returnValue="dtMTo = $event"  :label="$t('month_to')" >
                        </date-control>
                      </v-col>                   
                                
                      <v-col md="1" class="pt-0" style="text-align:right">                   
                        <v-btn
                          icon
                          tile
                          dark
                          :color="currentTheme"
                          :disabled="isProcessing"
                          @click="onClickButton('btnSearch01')"
                        >
                        <v-icon>mdi-magnify</v-icon>
                        </v-btn>                 
                      </v-col>     
                      <v-col md="5" class="pt-0">
                      
                      </v-col>            
                    </v-row>
                    <v-row align="center" justify="space-between" class="pt-0">
                      <v-col cols="12" class="pt-0">
                        <DxDataGrid                   
                          ref="grdDetail01"                         
                          :column-auto-width="true"               
                          :data-source="dataGrid1"
                          :height="limitHeight01"
                          :no-data-text="$t('no_data', 'common')"
                          :show-borders="true"
                          :show-column-lines="true"
                          :show-row-lines="true"                         
                          :onRowPrepared="onRowPrepared"
                        >
                          <DxColumn data-field="ROW_ORD" :allow-editing="false" :visible="false" /> 
                          <DxColumn data-field="ISTOTAL" :allow-editing="false" :visible="false" />  
                          <DxColumn data-field="WP_SEQ" :allow-editing="false" :visible="false" />                   
                          <DxColumn
                            data-field="WP_NAME"
                            :caption="$t('grd1_process')"
                            data-type="string"
                            :allow-editing="false"
                            width="200"
                            css-class="cell-align-left"
                            :fixed="true"
                            :fixedPosition="left"
                          />                         
                          <DxColumn
                            data-field="SHIFT_NAME"
                            :caption="$t('grd1_type')"
                            data-type="string"
                            :allow-editing="false"
                            width="120"
                            css-class="cell-align-left"
                            :fixed="true"
                            :fixedPosition="left"

                          />
                                                                              
                          <DxColumn data-field="C000" :caption="$t('grd1_total')" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C001" :caption="lstHeader01[0]['C001']" :visible="(lstHeader01[0]['C001']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C002" :caption="lstHeader01[0]['C002']" :visible="(lstHeader01[0]['C002']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C003" :caption="lstHeader01[0]['C003']" :visible="(lstHeader01[0]['C003']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C004" :caption="lstHeader01[0]['C004']" :visible="(lstHeader01[0]['C004']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C005" :caption="lstHeader01[0]['C005']" :visible="(lstHeader01[0]['C005']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C006" :caption="lstHeader01[0]['C006']" :visible="(lstHeader01[0]['C006']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C007" :caption="lstHeader01[0]['C007']" :visible="(lstHeader01[0]['C007']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C008" :caption="lstHeader01[0]['C008']" :visible="(lstHeader01[0]['C008']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C009" :caption="lstHeader01[0]['C009']" :visible="(lstHeader01[0]['C009']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />                    
                          <DxColumn data-field="C010" :caption="lstHeader01[0]['C010']" :visible="(lstHeader01[0]['C010']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C011" :caption="lstHeader01[0]['C011']" :visible="(lstHeader01[0]['C011']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C012" :caption="lstHeader01[0]['C012']" :visible="(lstHeader01[0]['C012']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C013" :caption="lstHeader01[0]['C013']" :visible="(lstHeader01[0]['C013']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C014" :caption="lstHeader01[0]['C014']" :visible="(lstHeader01[0]['C014']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C015" :caption="lstHeader01[0]['C015']" :visible="(lstHeader01[0]['C015']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C016" :caption="lstHeader01[0]['C016']" :visible="(lstHeader01[0]['C016']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C017" :caption="lstHeader01[0]['C017']" :visible="(lstHeader01[0]['C017']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C018" :caption="lstHeader01[0]['C018']" :visible="(lstHeader01[0]['C018']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C019" :caption="lstHeader01[0]['C019']" :visible="(lstHeader01[0]['C019']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C020" :caption="lstHeader01[0]['C020']" :visible="(lstHeader01[0]['C020']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C021" :caption="lstHeader01[0]['C021']" :visible="(lstHeader01[0]['C021']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C022" :caption="lstHeader01[0]['C022']" :visible="(lstHeader01[0]['C022']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C023" :caption="lstHeader01[0]['C023']" :visible="(lstHeader01[0]['C023']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C024" :caption="lstHeader01[0]['C024']" :visible="(lstHeader01[0]['C024']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C025" :caption="lstHeader01[0]['C025']" :visible="(lstHeader01[0]['C025']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C026" :caption="lstHeader01[0]['C026']" :visible="(lstHeader01[0]['C026']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C027" :caption="lstHeader01[0]['C027']" :visible="(lstHeader01[0]['C027']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C028" :caption="lstHeader01[0]['C028']" :visible="(lstHeader01[0]['C028']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C029" :caption="lstHeader01[0]['C029']" :visible="(lstHeader01[0]['C029']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C030" :caption="lstHeader01[0]['C030']" :visible="(lstHeader01[0]['C030']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C031" :caption="lstHeader01[0]['C031']" :visible="(lstHeader01[0]['C031']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C032" :caption="lstHeader01[0]['C032']" :visible="(lstHeader01[0]['C032']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C033" :caption="lstHeader01[0]['C033']" :visible="(lstHeader01[0]['C033']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C034" :caption="lstHeader01[0]['C034']" :visible="(lstHeader01[0]['C034']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C035" :caption="lstHeader01[0]['C035']" :visible="(lstHeader01[0]['C035']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C036" :caption="lstHeader01[0]['C036']" :visible="(lstHeader01[0]['C036']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C037" :caption="lstHeader01[0]['C037']" :visible="(lstHeader01[0]['C037']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C038" :caption="lstHeader01[0]['C038']" :visible="(lstHeader01[0]['C038']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C039" :caption="lstHeader01[0]['C039']" :visible="(lstHeader01[0]['C039']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C040" :caption="lstHeader01[0]['C040']" :visible="(lstHeader01[0]['C040']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C041" :caption="lstHeader01[0]['C041']" :visible="(lstHeader01[0]['C041']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C042" :caption="lstHeader01[0]['C042']" :visible="(lstHeader01[0]['C042']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C043" :caption="lstHeader01[0]['C043']" :visible="(lstHeader01[0]['C043']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C044" :caption="lstHeader01[0]['C044']" :visible="(lstHeader01[0]['C044']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C045" :caption="lstHeader01[0]['C045']" :visible="(lstHeader01[0]['C045']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C046" :caption="lstHeader01[0]['C046']" :visible="(lstHeader01[0]['C046']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C047" :caption="lstHeader01[0]['C047']" :visible="(lstHeader01[0]['C047']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C048" :caption="lstHeader01[0]['C048']" :visible="(lstHeader01[0]['C048']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C049" :caption="lstHeader01[0]['C049']" :visible="(lstHeader01[0]['C049']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C050" :caption="lstHeader01[0]['C050']" :visible="(lstHeader01[0]['C050']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C051" :caption="lstHeader01[0]['C051']" :visible="(lstHeader01[0]['C051']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C052" :caption="lstHeader01[0]['C052']" :visible="(lstHeader01[0]['C052']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C053" :caption="lstHeader01[0]['C053']" :visible="(lstHeader01[0]['C053']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C054" :caption="lstHeader01[0]['C054']" :visible="(lstHeader01[0]['C054']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C055" :caption="lstHeader01[0]['C055']" :visible="(lstHeader01[0]['C055']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C056" :caption="lstHeader01[0]['C056']" :visible="(lstHeader01[0]['C056']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C057" :caption="lstHeader01[0]['C057']" :visible="(lstHeader01[0]['C057']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C058" :caption="lstHeader01[0]['C058']" :visible="(lstHeader01[0]['C058']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C059" :caption="lstHeader01[0]['C059']" :visible="(lstHeader01[0]['C059']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C060" :caption="lstHeader01[0]['C060']" :visible="(lstHeader01[0]['C060']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />                                                                                
                          <DxColumn
                            data-field="-"
                            :caption="'-'"
                            data-type="string"
                            :allow-editing="false"                     
                            css-class="cell-align-left"
                          />            
                          <DxEditing mode="cell" :allow-updating="true" startEditAction="dblClick" />
                          <DxSelection mode="multiple" show-check-boxes-mode="none" />
                          <DxKeyboardNavigation :edit-on-key-press="true" />
                           <DxPaging :enabled="false"/>
                          <template #check-yn-template="{ data }">
                            <DxCheckBox :value="data.value === 'Y' ? true : false" @valueChanged="valueChanged($event, data.column.dataField, data.data)" />
                          </template>
                        </DxDataGrid>
                      </v-col>
                    </v-row>
                  </v-card>
                  <v-card class="pa-2 pt-0">
                    <v-row no-gutters>
                       <v-col class="px-0" md="2" align="left">
                        <b style="color:blue; ">{{$t('tab02_name')}}</b>
                      </v-col> 
                      <v-col md="1" class="pt-0">
                        <v-select                           
                            v-model="dtWFrom"
                            :label="$t('from_week')"
                            :items="dataList.lstWeek01"
                            item-value="CODEKEY"
                            item-text="CODEDESC"
                            dense
                            hide-details
                        />
                      </v-col>  
                      <v-col md="1" class="pt-0">
                        <date-control type='years' :value="dtYFrom" @returnValue="dtYFrom = $event;onChangeYear(1)" >
                        </date-control>
                      </v-col>  
                      <v-col md="1" class="pt-0">
                        <v-select                           
                            v-model="dtWTo"
                            :label="$t('to_week')"
                            :items="dataList.lstWeek02"
                            item-value="CODEKEY"
                            item-text="CODEDESC"
                            dense
                            hide-details
                        />
                      </v-col>                                             
                     
                      <v-col md="1" class="pt-0">
                        <date-control type='years' :value="dtYTo" @returnValue="dtYTo = $event;onChangeYear(2)" >
                        </date-control>
                      </v-col>         
                                
                      <v-col md="1" class="pt-0" style="text-align:right">                   
                        <v-btn
                          icon
                          tile
                          dark
                          :color="currentTheme"
                          :disabled="isProcessing"
                          @click="onClickButton('btnSearch02')"
                        >
                        <v-icon>mdi-magnify</v-icon>
                        </v-btn>                 
                      </v-col>     
                      <v-col md="5" class="pt-0">
                      
                      </v-col>            
                    </v-row>
                    <v-row align="center" justify="space-between" class="pt-0">
                      <v-col cols="12" class="pt-0">
                        <DxDataGrid                   
                          ref="grdDetail02"                        
                          :column-auto-width="true"               
                          :data-source="dataGrid2"
                          :height="limitHeight02"
                          :no-data-text="$t('no_data', 'common')"
                          :show-borders="true"
                          :show-column-lines="true"
                          :show-row-lines="true"
                          :onRowPrepared="onRowPrepared2"
                        >
                          <DxColumn data-field="ROW_ORD" :allow-editing="false" :visible="false" /> 
                          <DxColumn data-field="ISTOTAL" :allow-editing="false" :visible="false" />  
                          <DxColumn data-field="WP_SEQ" :allow-editing="false" :visible="false" />                   
                          <DxColumn
                            data-field="WP_NAME"
                            :caption="$t('grd1_process')"
                            data-type="string"
                            :allow-editing="false"
                            width="200"
                            css-class="cell-align-left"
                            :fixed="true"
                            :fixedPosition="left"
                          />                         
                          <DxColumn
                            data-field="SHIFT_NAME"
                            :caption="$t('grd1_type')"
                            data-type="string"
                            :allow-editing="false"
                            width="120"
                            css-class="cell-align-left"
                            :fixed="true"
                            :fixedPosition="left"
                          />
                          <DxColumn data-field="C000" :caption="$t('grd1_total')" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />                                                    
                          <DxColumn data-field="C001" :caption="lstHeader02[0]['C001']" :visible="(lstHeader02[0]['C001']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C002" :caption="lstHeader02[0]['C002']" :visible="(lstHeader02[0]['C002']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C003" :caption="lstHeader02[0]['C003']" :visible="(lstHeader02[0]['C003']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C004" :caption="lstHeader02[0]['C004']" :visible="(lstHeader02[0]['C004']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C005" :caption="lstHeader02[0]['C005']" :visible="(lstHeader02[0]['C005']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C006" :caption="lstHeader02[0]['C006']" :visible="(lstHeader02[0]['C006']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C007" :caption="lstHeader02[0]['C007']" :visible="(lstHeader02[0]['C007']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C008" :caption="lstHeader02[0]['C008']" :visible="(lstHeader02[0]['C008']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C009" :caption="lstHeader02[0]['C009']" :visible="(lstHeader02[0]['C009']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />                    
                          <DxColumn data-field="C010" :caption="lstHeader02[0]['C010']" :visible="(lstHeader02[0]['C010']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C011" :caption="lstHeader02[0]['C011']" :visible="(lstHeader02[0]['C011']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C012" :caption="lstHeader02[0]['C012']" :visible="(lstHeader02[0]['C012']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C013" :caption="lstHeader02[0]['C013']" :visible="(lstHeader02[0]['C013']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C014" :caption="lstHeader02[0]['C014']" :visible="(lstHeader02[0]['C014']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C015" :caption="lstHeader02[0]['C015']" :visible="(lstHeader02[0]['C015']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C016" :caption="lstHeader02[0]['C016']" :visible="(lstHeader02[0]['C016']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C017" :caption="lstHeader02[0]['C017']" :visible="(lstHeader02[0]['C017']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C018" :caption="lstHeader02[0]['C018']" :visible="(lstHeader02[0]['C018']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C019" :caption="lstHeader02[0]['C019']" :visible="(lstHeader02[0]['C019']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C020" :caption="lstHeader02[0]['C020']" :visible="(lstHeader02[0]['C020']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C021" :caption="lstHeader02[0]['C021']" :visible="(lstHeader02[0]['C021']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C022" :caption="lstHeader02[0]['C022']" :visible="(lstHeader02[0]['C022']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C023" :caption="lstHeader02[0]['C023']" :visible="(lstHeader02[0]['C023']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C024" :caption="lstHeader02[0]['C024']" :visible="(lstHeader02[0]['C024']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C025" :caption="lstHeader02[0]['C025']" :visible="(lstHeader02[0]['C025']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C026" :caption="lstHeader02[0]['C026']" :visible="(lstHeader02[0]['C026']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C027" :caption="lstHeader02[0]['C027']" :visible="(lstHeader02[0]['C027']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C028" :caption="lstHeader02[0]['C028']" :visible="(lstHeader02[0]['C028']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C029" :caption="lstHeader02[0]['C029']" :visible="(lstHeader02[0]['C029']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C030" :caption="lstHeader02[0]['C030']" :visible="(lstHeader02[0]['C030']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C031" :caption="lstHeader02[0]['C031']" :visible="(lstHeader02[0]['C031']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C032" :caption="lstHeader02[0]['C032']" :visible="(lstHeader02[0]['C032']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C033" :caption="lstHeader02[0]['C033']" :visible="(lstHeader02[0]['C033']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C034" :caption="lstHeader02[0]['C034']" :visible="(lstHeader02[0]['C034']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C035" :caption="lstHeader02[0]['C035']" :visible="(lstHeader02[0]['C035']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C036" :caption="lstHeader02[0]['C036']" :visible="(lstHeader02[0]['C036']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C037" :caption="lstHeader02[0]['C037']" :visible="(lstHeader02[0]['C037']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C038" :caption="lstHeader02[0]['C038']" :visible="(lstHeader02[0]['C038']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C039" :caption="lstHeader02[0]['C039']" :visible="(lstHeader02[0]['C039']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C040" :caption="lstHeader02[0]['C040']" :visible="(lstHeader02[0]['C040']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C041" :caption="lstHeader02[0]['C041']" :visible="(lstHeader02[0]['C041']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C042" :caption="lstHeader02[0]['C042']" :visible="(lstHeader02[0]['C042']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C043" :caption="lstHeader02[0]['C043']" :visible="(lstHeader02[0]['C043']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C044" :caption="lstHeader02[0]['C044']" :visible="(lstHeader02[0]['C044']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C045" :caption="lstHeader02[0]['C045']" :visible="(lstHeader02[0]['C045']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C046" :caption="lstHeader02[0]['C046']" :visible="(lstHeader02[0]['C046']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C047" :caption="lstHeader02[0]['C047']" :visible="(lstHeader02[0]['C047']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C048" :caption="lstHeader02[0]['C048']" :visible="(lstHeader02[0]['C048']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C049" :caption="lstHeader02[0]['C049']" :visible="(lstHeader02[0]['C049']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C050" :caption="lstHeader02[0]['C050']" :visible="(lstHeader02[0]['C050']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C051" :caption="lstHeader02[0]['C051']" :visible="(lstHeader02[0]['C051']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C052" :caption="lstHeader02[0]['C052']" :visible="(lstHeader02[0]['C052']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C053" :caption="lstHeader02[0]['C053']" :visible="(lstHeader02[0]['C053']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C054" :caption="lstHeader02[0]['C054']" :visible="(lstHeader02[0]['C054']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C055" :caption="lstHeader02[0]['C055']" :visible="(lstHeader02[0]['C055']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C056" :caption="lstHeader02[0]['C056']" :visible="(lstHeader02[0]['C056']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C057" :caption="lstHeader02[0]['C057']" :visible="(lstHeader02[0]['C057']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C058" :caption="lstHeader02[0]['C058']" :visible="(lstHeader02[0]['C058']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C059" :caption="lstHeader02[0]['C059']" :visible="(lstHeader02[0]['C059']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C060" :caption="lstHeader02[0]['C060']" :visible="(lstHeader02[0]['C060']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C061" :caption="lstHeader02[0]['C061']" :visible="(lstHeader02[0]['C061']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C062" :caption="lstHeader02[0]['C062']" :visible="(lstHeader02[0]['C062']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C063" :caption="lstHeader02[0]['C063']" :visible="(lstHeader02[0]['C063']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C064" :caption="lstHeader02[0]['C064']" :visible="(lstHeader02[0]['C064']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C065" :caption="lstHeader02[0]['C065']" :visible="(lstHeader02[0]['C065']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C066" :caption="lstHeader02[0]['C066']" :visible="(lstHeader02[0]['C066']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C067" :caption="lstHeader02[0]['C067']" :visible="(lstHeader02[0]['C067']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C068" :caption="lstHeader02[0]['C068']" :visible="(lstHeader02[0]['C068']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C069" :caption="lstHeader02[0]['C069']" :visible="(lstHeader02[0]['C069']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C070" :caption="lstHeader02[0]['C070']" :visible="(lstHeader02[0]['C070']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C071" :caption="lstHeader02[0]['C071']" :visible="(lstHeader02[0]['C071']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C072" :caption="lstHeader02[0]['C072']" :visible="(lstHeader02[0]['C072']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C073" :caption="lstHeader02[0]['C073']" :visible="(lstHeader02[0]['C073']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C074" :caption="lstHeader02[0]['C074']" :visible="(lstHeader02[0]['C074']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C075" :caption="lstHeader02[0]['C075']" :visible="(lstHeader02[0]['C075']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C076" :caption="lstHeader02[0]['C076']" :visible="(lstHeader02[0]['C076']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C077" :caption="lstHeader02[0]['C077']" :visible="(lstHeader02[0]['C077']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C078" :caption="lstHeader02[0]['C078']" :visible="(lstHeader02[0]['C078']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C079" :caption="lstHeader02[0]['C079']" :visible="(lstHeader02[0]['C079']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C080" :caption="lstHeader02[0]['C080']" :visible="(lstHeader02[0]['C080']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C081" :caption="lstHeader02[0]['C081']" :visible="(lstHeader02[0]['C081']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C082" :caption="lstHeader02[0]['C082']" :visible="(lstHeader02[0]['C082']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C083" :caption="lstHeader02[0]['C083']" :visible="(lstHeader02[0]['C083']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C084" :caption="lstHeader02[0]['C084']" :visible="(lstHeader02[0]['C084']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C085" :caption="lstHeader02[0]['C085']" :visible="(lstHeader02[0]['C085']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C086" :caption="lstHeader02[0]['C086']" :visible="(lstHeader02[0]['C086']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C087" :caption="lstHeader02[0]['C087']" :visible="(lstHeader02[0]['C087']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C088" :caption="lstHeader02[0]['C088']" :visible="(lstHeader02[0]['C088']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C089" :caption="lstHeader02[0]['C089']" :visible="(lstHeader02[0]['C089']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C090" :caption="lstHeader02[0]['C090']" :visible="(lstHeader02[0]['C090']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C091" :caption="lstHeader02[0]['C091']" :visible="(lstHeader02[0]['C091']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C092" :caption="lstHeader02[0]['C092']" :visible="(lstHeader02[0]['C092']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C093" :caption="lstHeader02[0]['C093']" :visible="(lstHeader02[0]['C093']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C094" :caption="lstHeader02[0]['C094']" :visible="(lstHeader02[0]['C094']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C095" :caption="lstHeader02[0]['C095']" :visible="(lstHeader02[0]['C095']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C096" :caption="lstHeader02[0]['C096']" :visible="(lstHeader02[0]['C096']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C097" :caption="lstHeader02[0]['C097']" :visible="(lstHeader02[0]['C097']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C098" :caption="lstHeader02[0]['C098']" :visible="(lstHeader02[0]['C098']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C099" :caption="lstHeader02[0]['C099']" :visible="(lstHeader02[0]['C099']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C100" :caption="lstHeader02[0]['C100']" :visible="(lstHeader02[0]['C100']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C101" :caption="lstHeader02[0]['C101']" :visible="(lstHeader02[0]['C101']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C102" :caption="lstHeader02[0]['C102']" :visible="(lstHeader02[0]['C102']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C103" :caption="lstHeader02[0]['C103']" :visible="(lstHeader02[0]['C103']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C104" :caption="lstHeader02[0]['C104']" :visible="(lstHeader02[0]['C104']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C105" :caption="lstHeader02[0]['C105']" :visible="(lstHeader02[0]['C105']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C106" :caption="lstHeader02[0]['C106']" :visible="(lstHeader02[0]['C106']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C107" :caption="lstHeader02[0]['C107']" :visible="(lstHeader02[0]['C107']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C108" :caption="lstHeader02[0]['C108']" :visible="(lstHeader02[0]['C108']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C109" :caption="lstHeader02[0]['C109']" :visible="(lstHeader02[0]['C109']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />                    
                          <DxColumn data-field="C110" :caption="lstHeader02[0]['C110']" :visible="(lstHeader02[0]['C110']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C111" :caption="lstHeader02[0]['C111']" :visible="(lstHeader02[0]['C111']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C112" :caption="lstHeader02[0]['C112']" :visible="(lstHeader02[0]['C112']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C113" :caption="lstHeader02[0]['C113']" :visible="(lstHeader02[0]['C113']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C114" :caption="lstHeader02[0]['C114']" :visible="(lstHeader02[0]['C114']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C115" :caption="lstHeader02[0]['C115']" :visible="(lstHeader02[0]['C115']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C116" :caption="lstHeader02[0]['C116']" :visible="(lstHeader02[0]['C116']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C117" :caption="lstHeader02[0]['C117']" :visible="(lstHeader02[0]['C117']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C118" :caption="lstHeader02[0]['C118']" :visible="(lstHeader02[0]['C118']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C119" :caption="lstHeader02[0]['C119']" :visible="(lstHeader02[0]['C119']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C120" :caption="lstHeader02[0]['C120']" :visible="(lstHeader02[0]['C120']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C121" :caption="lstHeader02[0]['C121']" :visible="(lstHeader02[0]['C121']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C122" :caption="lstHeader02[0]['C122']" :visible="(lstHeader02[0]['C122']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C123" :caption="lstHeader02[0]['C123']" :visible="(lstHeader02[0]['C123']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C124" :caption="lstHeader02[0]['C124']" :visible="(lstHeader02[0]['C124']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C125" :caption="lstHeader02[0]['C125']" :visible="(lstHeader02[0]['C125']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C126" :caption="lstHeader02[0]['C126']" :visible="(lstHeader02[0]['C126']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C127" :caption="lstHeader02[0]['C127']" :visible="(lstHeader02[0]['C127']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C128" :caption="lstHeader02[0]['C128']" :visible="(lstHeader02[0]['C128']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C129" :caption="lstHeader02[0]['C129']" :visible="(lstHeader02[0]['C129']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C130" :caption="lstHeader02[0]['C130']" :visible="(lstHeader02[0]['C130']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C131" :caption="lstHeader02[0]['C131']" :visible="(lstHeader02[0]['C131']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C132" :caption="lstHeader02[0]['C132']" :visible="(lstHeader02[0]['C132']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C133" :caption="lstHeader02[0]['C133']" :visible="(lstHeader02[0]['C133']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C134" :caption="lstHeader02[0]['C134']" :visible="(lstHeader02[0]['C134']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C135" :caption="lstHeader02[0]['C135']" :visible="(lstHeader02[0]['C135']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C136" :caption="lstHeader02[0]['C136']" :visible="(lstHeader02[0]['C136']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C137" :caption="lstHeader02[0]['C137']" :visible="(lstHeader02[0]['C137']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C138" :caption="lstHeader02[0]['C138']" :visible="(lstHeader02[0]['C138']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C139" :caption="lstHeader02[0]['C139']" :visible="(lstHeader02[0]['C139']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C140" :caption="lstHeader02[0]['C140']" :visible="(lstHeader02[0]['C140']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C141" :caption="lstHeader02[0]['C141']" :visible="(lstHeader02[0]['C141']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C142" :caption="lstHeader02[0]['C142']" :visible="(lstHeader02[0]['C142']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C143" :caption="lstHeader02[0]['C143']" :visible="(lstHeader02[0]['C143']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C144" :caption="lstHeader02[0]['C144']" :visible="(lstHeader02[0]['C144']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C145" :caption="lstHeader02[0]['C145']" :visible="(lstHeader02[0]['C145']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C146" :caption="lstHeader02[0]['C146']" :visible="(lstHeader02[0]['C146']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C147" :caption="lstHeader02[0]['C147']" :visible="(lstHeader02[0]['C147']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C148" :caption="lstHeader02[0]['C148']" :visible="(lstHeader02[0]['C148']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C149" :caption="lstHeader02[0]['C149']" :visible="(lstHeader02[0]['C149']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C150" :caption="lstHeader02[0]['C150']" :visible="(lstHeader02[0]['C150']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C151" :caption="lstHeader02[0]['C151']" :visible="(lstHeader02[0]['C151']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C152" :caption="lstHeader02[0]['C152']" :visible="(lstHeader02[0]['C152']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C153" :caption="lstHeader02[0]['C153']" :visible="(lstHeader02[0]['C153']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C154" :caption="lstHeader02[0]['C154']" :visible="(lstHeader02[0]['C154']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C155" :caption="lstHeader02[0]['C155']" :visible="(lstHeader02[0]['C155']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C156" :caption="lstHeader02[0]['C156']" :visible="(lstHeader02[0]['C156']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C157" :caption="lstHeader02[0]['C157']" :visible="(lstHeader02[0]['C157']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C158" :caption="lstHeader02[0]['C158']" :visible="(lstHeader02[0]['C158']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C159" :caption="lstHeader02[0]['C159']" :visible="(lstHeader02[0]['C159']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C160" :caption="lstHeader02[0]['C160']" :visible="(lstHeader02[0]['C160']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C161" :caption="lstHeader02[0]['C161']" :visible="(lstHeader02[0]['C161']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C162" :caption="lstHeader02[0]['C162']" :visible="(lstHeader02[0]['C162']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C163" :caption="lstHeader02[0]['C163']" :visible="(lstHeader02[0]['C163']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C164" :caption="lstHeader02[0]['C164']" :visible="(lstHeader02[0]['C164']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C165" :caption="lstHeader02[0]['C165']" :visible="(lstHeader02[0]['C165']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C166" :caption="lstHeader02[0]['C166']" :visible="(lstHeader02[0]['C166']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C167" :caption="lstHeader02[0]['C167']" :visible="(lstHeader02[0]['C167']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C168" :caption="lstHeader02[0]['C168']" :visible="(lstHeader02[0]['C168']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C169" :caption="lstHeader02[0]['C169']" :visible="(lstHeader02[0]['C169']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C170" :caption="lstHeader02[0]['C170']" :visible="(lstHeader02[0]['C170']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C171" :caption="lstHeader02[0]['C171']" :visible="(lstHeader02[0]['C171']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C172" :caption="lstHeader02[0]['C172']" :visible="(lstHeader02[0]['C172']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C173" :caption="lstHeader02[0]['C173']" :visible="(lstHeader02[0]['C173']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C174" :caption="lstHeader02[0]['C174']" :visible="(lstHeader02[0]['C174']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C175" :caption="lstHeader02[0]['C175']" :visible="(lstHeader02[0]['C175']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C176" :caption="lstHeader02[0]['C176']" :visible="(lstHeader02[0]['C176']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C177" :caption="lstHeader02[0]['C177']" :visible="(lstHeader02[0]['C177']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C178" :caption="lstHeader02[0]['C178']" :visible="(lstHeader02[0]['C178']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C179" :caption="lstHeader02[0]['C179']" :visible="(lstHeader02[0]['C179']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C180" :caption="lstHeader02[0]['C180']" :visible="(lstHeader02[0]['C180']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C181" :caption="lstHeader02[0]['C181']" :visible="(lstHeader02[0]['C181']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C182" :caption="lstHeader02[0]['C182']" :visible="(lstHeader02[0]['C182']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C183" :caption="lstHeader02[0]['C183']" :visible="(lstHeader02[0]['C183']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C184" :caption="lstHeader02[0]['C184']" :visible="(lstHeader02[0]['C184']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C185" :caption="lstHeader02[0]['C185']" :visible="(lstHeader02[0]['C185']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C186" :caption="lstHeader02[0]['C186']" :visible="(lstHeader02[0]['C186']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C187" :caption="lstHeader02[0]['C187']" :visible="(lstHeader02[0]['C187']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C188" :caption="lstHeader02[0]['C188']" :visible="(lstHeader02[0]['C188']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C189" :caption="lstHeader02[0]['C189']" :visible="(lstHeader02[0]['C189']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C190" :caption="lstHeader02[0]['C190']" :visible="(lstHeader02[0]['C190']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C191" :caption="lstHeader02[0]['C191']" :visible="(lstHeader02[0]['C191']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C192" :caption="lstHeader02[0]['C192']" :visible="(lstHeader02[0]['C192']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C193" :caption="lstHeader02[0]['C193']" :visible="(lstHeader02[0]['C193']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C194" :caption="lstHeader02[0]['C194']" :visible="(lstHeader02[0]['C194']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C195" :caption="lstHeader02[0]['C195']" :visible="(lstHeader02[0]['C195']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C196" :caption="lstHeader02[0]['C196']" :visible="(lstHeader02[0]['C196']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C197" :caption="lstHeader02[0]['C197']" :visible="(lstHeader02[0]['C197']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C198" :caption="lstHeader02[0]['C198']" :visible="(lstHeader02[0]['C198']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C199" :caption="lstHeader02[0]['C199']" :visible="(lstHeader02[0]['C199']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />                          
                          <DxColumn
                            data-field="-"
                            :caption="'-'"
                            data-type="string"
                            :allow-editing="false"                     
                            css-class="cell-align-left"
                          />            
                          <DxEditing mode="cell" :allow-updating="true" startEditAction="dblClick" />
                          <DxSelection mode="multiple" show-check-boxes-mode="none" />
                          <DxKeyboardNavigation :edit-on-key-press="true" />
                           <DxPaging :enabled="false"/>
                          <template #check-yn-template="{ data }">
                            <DxCheckBox :value="data.value === 'Y' ? true : false" @valueChanged="valueChanged($event, data.column.dataField, data.data)" />
                          </template>
                        </DxDataGrid>
                      </v-col>
                    </v-row>
                  </v-card>
                  <v-card class="pa-2 pt-0" v-show="selectedTab === '3'">
                    <v-row no-gutters>                   
                      <v-col md="2" class="pt-0">
                       <v-menu
                        ref="menuFromDt"
                        :close-on-content-click="true"
                        :return-value.sync="dtDateFrom"
                        transition="scale-transition"
                        offset-y
                        max-width="290px"
                        min-width="290px"
                      >
                        <template v-slot:activator="{ on, attrs }">
                          <v-text-field
                            v-model="dtDateFrom"
                            :label="$t('from_date')"
                            readonly
                            hide-details
                            dense
                            v-bind="attrs"
                            v-on="on"
                          ></v-text-field>
                        </template>
                        <v-date-picker
                          v-model="dtDateFrom"
                          type="date"
                          no-title
                          scrollable
                          @input="$refs.menuFromDt.save(dtDateFrom)"
                        ></v-date-picker>
                      </v-menu>
                      </v-col>  
                      <v-col md="2" class="pt-0">
                        <v-menu
                          ref="menuToDt"
                          :close-on-content-click="true"
                          :return-value.sync="dtDateTo"
                          transition="scale-transition"
                          offset-y
                          max-width="290px"
                          min-width="290px"
                        >
                          <template v-slot:activator="{ on, attrs }">
                            <v-text-field
                              v-model="dtDateTo"
                              :label="$t('to_date')"
                              readonly
                              hide-details
                              dense
                              v-bind="attrs"
                              v-on="on"
                            ></v-text-field>
                          </template>
                          <v-date-picker
                            v-model="dtDateTo"
                            type="date"
                            no-title
                            scrollable
                            @input="$refs.menuToDt.save(dtDateTo)"
                          ></v-date-picker>
                        </v-menu>
                      </v-col>                   
                                
                      <v-col md="1" class="pt-0" style="text-align:right">                   
                        <v-btn
                          icon
                          tile
                          dark
                          :color="currentTheme"
                          :disabled="isProcessing"
                          @click="onClickButton('btnSearch03')"
                        >
                        <v-icon>mdi-magnify</v-icon>
                        </v-btn>                 
                      </v-col>     
                      <v-col md="7" class="pt-0">
                      
                      </v-col>            
                    </v-row>
                    <v-row align="center" justify="space-between" class="pt-0">
                      <v-col cols="12" class="pt-0">
                        <DxDataGrid                   
                          ref="grdDetail03"                         
                          :column-auto-width="true"               
                          :data-source="dataGrid3"
                          :height="limitHeight"
                          :no-data-text="$t('no_data', 'common')"
                          :show-borders="true"
                          :show-column-lines="true"
                          :show-row-lines="true"
                          :onRowPrepared="onRowPrepared"
                        >
                          <DxColumn data-field="ROW_ORD" :allow-editing="false" :visible="false" /> 
                          <DxColumn data-field="ISTOTAL" :allow-editing="false" :visible="false" />  
                          <DxColumn data-field="WP_SEQ" :allow-editing="false" :visible="false" />                   
                          <DxColumn
                            data-field="WP_NAME"
                            :caption="$t('grd1_process')"
                            data-type="string"
                            :allow-editing="false"
                            width="200"
                            css-class="cell-align-left"
                          />                         
                          <DxColumn
                            data-field="SHIFT_NAME"
                            :caption="$t('grd1_type')"
                            data-type="string"
                            :allow-editing="false"
                            width="80"
                            css-class="cell-align-left"
                          />
                          <DxColumn data-field="C000" :caption="$t('grd1_total')" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />                                                    
                          <DxColumn data-field="C001" :caption="lstHeader03[0]['C001']" :visible="(lstHeader03[0]['C001']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C002" :caption="lstHeader03[0]['C002']" :visible="(lstHeader03[0]['C002']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C003" :caption="lstHeader03[0]['C003']" :visible="(lstHeader03[0]['C003']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C004" :caption="lstHeader03[0]['C004']" :visible="(lstHeader03[0]['C004']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C005" :caption="lstHeader03[0]['C005']" :visible="(lstHeader03[0]['C005']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C006" :caption="lstHeader03[0]['C006']" :visible="(lstHeader03[0]['C006']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C007" :caption="lstHeader03[0]['C007']" :visible="(lstHeader03[0]['C007']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C008" :caption="lstHeader03[0]['C008']" :visible="(lstHeader03[0]['C008']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C009" :caption="lstHeader03[0]['C009']" :visible="(lstHeader03[0]['C009']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />                    
                          <DxColumn data-field="C010" :caption="lstHeader03[0]['C010']" :visible="(lstHeader03[0]['C010']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C011" :caption="lstHeader03[0]['C011']" :visible="(lstHeader03[0]['C011']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C012" :caption="lstHeader03[0]['C012']" :visible="(lstHeader03[0]['C012']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C013" :caption="lstHeader03[0]['C013']" :visible="(lstHeader03[0]['C013']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C014" :caption="lstHeader03[0]['C014']" :visible="(lstHeader03[0]['C014']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C015" :caption="lstHeader03[0]['C015']" :visible="(lstHeader03[0]['C015']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C016" :caption="lstHeader03[0]['C016']" :visible="(lstHeader03[0]['C016']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C017" :caption="lstHeader03[0]['C017']" :visible="(lstHeader03[0]['C017']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C018" :caption="lstHeader03[0]['C018']" :visible="(lstHeader03[0]['C018']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C019" :caption="lstHeader03[0]['C019']" :visible="(lstHeader03[0]['C019']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C020" :caption="lstHeader03[0]['C020']" :visible="(lstHeader03[0]['C020']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C021" :caption="lstHeader03[0]['C021']" :visible="(lstHeader03[0]['C021']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C022" :caption="lstHeader03[0]['C022']" :visible="(lstHeader03[0]['C022']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C023" :caption="lstHeader03[0]['C023']" :visible="(lstHeader03[0]['C023']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C024" :caption="lstHeader03[0]['C024']" :visible="(lstHeader03[0]['C024']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C025" :caption="lstHeader03[0]['C025']" :visible="(lstHeader03[0]['C025']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C026" :caption="lstHeader03[0]['C026']" :visible="(lstHeader03[0]['C026']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C027" :caption="lstHeader03[0]['C027']" :visible="(lstHeader03[0]['C027']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C028" :caption="lstHeader03[0]['C028']" :visible="(lstHeader03[0]['C028']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C029" :caption="lstHeader03[0]['C029']" :visible="(lstHeader03[0]['C029']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C030" :caption="lstHeader03[0]['C030']" :visible="(lstHeader03[0]['C030']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C031" :caption="lstHeader03[0]['C031']" :visible="(lstHeader03[0]['C031']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C032" :caption="lstHeader03[0]['C032']" :visible="(lstHeader03[0]['C032']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C033" :caption="lstHeader03[0]['C033']" :visible="(lstHeader03[0]['C033']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C034" :caption="lstHeader03[0]['C034']" :visible="(lstHeader03[0]['C034']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C035" :caption="lstHeader03[0]['C035']" :visible="(lstHeader03[0]['C035']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C036" :caption="lstHeader03[0]['C036']" :visible="(lstHeader03[0]['C036']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C037" :caption="lstHeader03[0]['C037']" :visible="(lstHeader03[0]['C037']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C038" :caption="lstHeader03[0]['C038']" :visible="(lstHeader03[0]['C038']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C039" :caption="lstHeader03[0]['C039']" :visible="(lstHeader03[0]['C039']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C040" :caption="lstHeader03[0]['C040']" :visible="(lstHeader03[0]['C040']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C041" :caption="lstHeader03[0]['C041']" :visible="(lstHeader03[0]['C041']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C042" :caption="lstHeader03[0]['C042']" :visible="(lstHeader03[0]['C042']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C043" :caption="lstHeader03[0]['C043']" :visible="(lstHeader03[0]['C043']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C044" :caption="lstHeader03[0]['C044']" :visible="(lstHeader03[0]['C044']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C045" :caption="lstHeader03[0]['C045']" :visible="(lstHeader03[0]['C045']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C046" :caption="lstHeader03[0]['C046']" :visible="(lstHeader03[0]['C046']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C047" :caption="lstHeader03[0]['C047']" :visible="(lstHeader03[0]['C047']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C048" :caption="lstHeader03[0]['C048']" :visible="(lstHeader03[0]['C048']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C049" :caption="lstHeader03[0]['C049']" :visible="(lstHeader03[0]['C049']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C050" :caption="lstHeader03[0]['C050']" :visible="(lstHeader03[0]['C050']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C051" :caption="lstHeader03[0]['C051']" :visible="(lstHeader03[0]['C051']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C052" :caption="lstHeader03[0]['C052']" :visible="(lstHeader03[0]['C052']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C053" :caption="lstHeader03[0]['C053']" :visible="(lstHeader03[0]['C053']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C054" :caption="lstHeader03[0]['C054']" :visible="(lstHeader03[0]['C054']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C055" :caption="lstHeader03[0]['C055']" :visible="(lstHeader03[0]['C055']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C056" :caption="lstHeader03[0]['C056']" :visible="(lstHeader03[0]['C056']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C057" :caption="lstHeader03[0]['C057']" :visible="(lstHeader03[0]['C057']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C058" :caption="lstHeader03[0]['C058']" :visible="(lstHeader03[0]['C058']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C059" :caption="lstHeader03[0]['C059']" :visible="(lstHeader03[0]['C059']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C060" :caption="lstHeader03[0]['C060']" :visible="(lstHeader03[0]['C060']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C061" :caption="lstHeader03[0]['C061']" :visible="(lstHeader03[0]['C061']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C062" :caption="lstHeader03[0]['C062']" :visible="(lstHeader03[0]['C062']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C063" :caption="lstHeader03[0]['C063']" :visible="(lstHeader03[0]['C063']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C064" :caption="lstHeader03[0]['C064']" :visible="(lstHeader03[0]['C064']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C065" :caption="lstHeader03[0]['C065']" :visible="(lstHeader03[0]['C065']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C066" :caption="lstHeader03[0]['C066']" :visible="(lstHeader03[0]['C066']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C067" :caption="lstHeader03[0]['C067']" :visible="(lstHeader03[0]['C067']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C068" :caption="lstHeader03[0]['C068']" :visible="(lstHeader03[0]['C068']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C069" :caption="lstHeader03[0]['C069']" :visible="(lstHeader03[0]['C069']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C070" :caption="lstHeader03[0]['C070']" :visible="(lstHeader03[0]['C070']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C071" :caption="lstHeader03[0]['C071']" :visible="(lstHeader03[0]['C071']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C072" :caption="lstHeader03[0]['C072']" :visible="(lstHeader03[0]['C072']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C073" :caption="lstHeader03[0]['C073']" :visible="(lstHeader03[0]['C073']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C074" :caption="lstHeader03[0]['C074']" :visible="(lstHeader03[0]['C074']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C075" :caption="lstHeader03[0]['C075']" :visible="(lstHeader03[0]['C075']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C076" :caption="lstHeader03[0]['C076']" :visible="(lstHeader03[0]['C076']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C077" :caption="lstHeader03[0]['C077']" :visible="(lstHeader03[0]['C077']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C078" :caption="lstHeader03[0]['C078']" :visible="(lstHeader03[0]['C078']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C079" :caption="lstHeader03[0]['C079']" :visible="(lstHeader03[0]['C079']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C080" :caption="lstHeader03[0]['C080']" :visible="(lstHeader03[0]['C080']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C081" :caption="lstHeader03[0]['C081']" :visible="(lstHeader03[0]['C081']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C082" :caption="lstHeader03[0]['C082']" :visible="(lstHeader03[0]['C082']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C083" :caption="lstHeader03[0]['C083']" :visible="(lstHeader03[0]['C083']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C084" :caption="lstHeader03[0]['C084']" :visible="(lstHeader03[0]['C084']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C085" :caption="lstHeader03[0]['C085']" :visible="(lstHeader03[0]['C085']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C086" :caption="lstHeader03[0]['C086']" :visible="(lstHeader03[0]['C086']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C087" :caption="lstHeader03[0]['C087']" :visible="(lstHeader03[0]['C087']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C088" :caption="lstHeader03[0]['C088']" :visible="(lstHeader03[0]['C088']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C089" :caption="lstHeader03[0]['C089']" :visible="(lstHeader03[0]['C089']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C090" :caption="lstHeader03[0]['C090']" :visible="(lstHeader03[0]['C090']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C091" :caption="lstHeader03[0]['C091']" :visible="(lstHeader03[0]['C091']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C092" :caption="lstHeader03[0]['C092']" :visible="(lstHeader03[0]['C092']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C093" :caption="lstHeader03[0]['C093']" :visible="(lstHeader03[0]['C093']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C094" :caption="lstHeader03[0]['C094']" :visible="(lstHeader03[0]['C094']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C095" :caption="lstHeader03[0]['C095']" :visible="(lstHeader03[0]['C095']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C096" :caption="lstHeader03[0]['C096']" :visible="(lstHeader03[0]['C096']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C097" :caption="lstHeader03[0]['C097']" :visible="(lstHeader03[0]['C097']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C098" :caption="lstHeader03[0]['C098']" :visible="(lstHeader03[0]['C098']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C099" :caption="lstHeader03[0]['C099']" :visible="(lstHeader03[0]['C099']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C100" :caption="lstHeader03[0]['C100']" :visible="(lstHeader03[0]['C100']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C101" :caption="lstHeader03[0]['C101']" :visible="(lstHeader03[0]['C101']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C102" :caption="lstHeader03[0]['C102']" :visible="(lstHeader03[0]['C102']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C103" :caption="lstHeader03[0]['C103']" :visible="(lstHeader03[0]['C103']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C104" :caption="lstHeader03[0]['C104']" :visible="(lstHeader03[0]['C104']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C105" :caption="lstHeader03[0]['C105']" :visible="(lstHeader03[0]['C105']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C106" :caption="lstHeader03[0]['C106']" :visible="(lstHeader03[0]['C106']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C107" :caption="lstHeader03[0]['C107']" :visible="(lstHeader03[0]['C107']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C108" :caption="lstHeader03[0]['C108']" :visible="(lstHeader03[0]['C108']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C109" :caption="lstHeader03[0]['C109']" :visible="(lstHeader03[0]['C109']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />                    
                          <DxColumn data-field="C110" :caption="lstHeader03[0]['C110']" :visible="(lstHeader03[0]['C110']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C111" :caption="lstHeader03[0]['C111']" :visible="(lstHeader03[0]['C111']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C112" :caption="lstHeader03[0]['C112']" :visible="(lstHeader03[0]['C112']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C113" :caption="lstHeader03[0]['C113']" :visible="(lstHeader03[0]['C113']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C114" :caption="lstHeader03[0]['C114']" :visible="(lstHeader03[0]['C114']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C115" :caption="lstHeader03[0]['C115']" :visible="(lstHeader03[0]['C115']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C116" :caption="lstHeader03[0]['C116']" :visible="(lstHeader03[0]['C116']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C117" :caption="lstHeader03[0]['C117']" :visible="(lstHeader03[0]['C117']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C118" :caption="lstHeader03[0]['C118']" :visible="(lstHeader03[0]['C118']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C119" :caption="lstHeader03[0]['C119']" :visible="(lstHeader03[0]['C119']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C120" :caption="lstHeader03[0]['C120']" :visible="(lstHeader03[0]['C120']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C121" :caption="lstHeader03[0]['C121']" :visible="(lstHeader03[0]['C121']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C122" :caption="lstHeader03[0]['C122']" :visible="(lstHeader03[0]['C122']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C123" :caption="lstHeader03[0]['C123']" :visible="(lstHeader03[0]['C123']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C124" :caption="lstHeader03[0]['C124']" :visible="(lstHeader03[0]['C124']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C125" :caption="lstHeader03[0]['C125']" :visible="(lstHeader03[0]['C125']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C126" :caption="lstHeader03[0]['C126']" :visible="(lstHeader03[0]['C126']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C127" :caption="lstHeader03[0]['C127']" :visible="(lstHeader03[0]['C127']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C128" :caption="lstHeader03[0]['C128']" :visible="(lstHeader03[0]['C128']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C129" :caption="lstHeader03[0]['C129']" :visible="(lstHeader03[0]['C129']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C130" :caption="lstHeader03[0]['C130']" :visible="(lstHeader03[0]['C130']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C131" :caption="lstHeader03[0]['C131']" :visible="(lstHeader03[0]['C131']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C132" :caption="lstHeader03[0]['C132']" :visible="(lstHeader03[0]['C132']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C133" :caption="lstHeader03[0]['C133']" :visible="(lstHeader03[0]['C133']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C134" :caption="lstHeader03[0]['C134']" :visible="(lstHeader03[0]['C134']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C135" :caption="lstHeader03[0]['C135']" :visible="(lstHeader03[0]['C135']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C136" :caption="lstHeader03[0]['C136']" :visible="(lstHeader03[0]['C136']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C137" :caption="lstHeader03[0]['C137']" :visible="(lstHeader03[0]['C137']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C138" :caption="lstHeader03[0]['C138']" :visible="(lstHeader03[0]['C138']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C139" :caption="lstHeader03[0]['C139']" :visible="(lstHeader03[0]['C139']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C140" :caption="lstHeader03[0]['C140']" :visible="(lstHeader03[0]['C140']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C141" :caption="lstHeader03[0]['C141']" :visible="(lstHeader03[0]['C141']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C142" :caption="lstHeader03[0]['C142']" :visible="(lstHeader03[0]['C142']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C143" :caption="lstHeader03[0]['C143']" :visible="(lstHeader03[0]['C143']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C144" :caption="lstHeader03[0]['C144']" :visible="(lstHeader03[0]['C144']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C145" :caption="lstHeader03[0]['C145']" :visible="(lstHeader03[0]['C145']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C146" :caption="lstHeader03[0]['C146']" :visible="(lstHeader03[0]['C146']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C147" :caption="lstHeader03[0]['C147']" :visible="(lstHeader03[0]['C147']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C148" :caption="lstHeader03[0]['C148']" :visible="(lstHeader03[0]['C148']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C149" :caption="lstHeader03[0]['C149']" :visible="(lstHeader03[0]['C149']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C150" :caption="lstHeader03[0]['C150']" :visible="(lstHeader03[0]['C150']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C151" :caption="lstHeader03[0]['C151']" :visible="(lstHeader03[0]['C151']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C152" :caption="lstHeader03[0]['C152']" :visible="(lstHeader03[0]['C152']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C153" :caption="lstHeader03[0]['C153']" :visible="(lstHeader03[0]['C153']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C154" :caption="lstHeader03[0]['C154']" :visible="(lstHeader03[0]['C154']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C155" :caption="lstHeader03[0]['C155']" :visible="(lstHeader03[0]['C155']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C156" :caption="lstHeader03[0]['C156']" :visible="(lstHeader03[0]['C156']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C157" :caption="lstHeader03[0]['C157']" :visible="(lstHeader03[0]['C157']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C158" :caption="lstHeader03[0]['C158']" :visible="(lstHeader03[0]['C158']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C159" :caption="lstHeader03[0]['C159']" :visible="(lstHeader03[0]['C159']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C160" :caption="lstHeader03[0]['C160']" :visible="(lstHeader03[0]['C160']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C161" :caption="lstHeader03[0]['C161']" :visible="(lstHeader03[0]['C161']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C162" :caption="lstHeader03[0]['C162']" :visible="(lstHeader03[0]['C162']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C163" :caption="lstHeader03[0]['C163']" :visible="(lstHeader03[0]['C163']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C164" :caption="lstHeader03[0]['C164']" :visible="(lstHeader03[0]['C164']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C165" :caption="lstHeader03[0]['C165']" :visible="(lstHeader03[0]['C165']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C166" :caption="lstHeader03[0]['C166']" :visible="(lstHeader03[0]['C166']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C167" :caption="lstHeader03[0]['C167']" :visible="(lstHeader03[0]['C167']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C168" :caption="lstHeader03[0]['C168']" :visible="(lstHeader03[0]['C168']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C169" :caption="lstHeader03[0]['C169']" :visible="(lstHeader03[0]['C169']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C170" :caption="lstHeader03[0]['C170']" :visible="(lstHeader03[0]['C170']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C171" :caption="lstHeader03[0]['C171']" :visible="(lstHeader03[0]['C171']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C172" :caption="lstHeader03[0]['C172']" :visible="(lstHeader03[0]['C172']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C173" :caption="lstHeader03[0]['C173']" :visible="(lstHeader03[0]['C173']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C174" :caption="lstHeader03[0]['C174']" :visible="(lstHeader03[0]['C174']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C175" :caption="lstHeader03[0]['C175']" :visible="(lstHeader03[0]['C175']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C176" :caption="lstHeader03[0]['C176']" :visible="(lstHeader03[0]['C176']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C177" :caption="lstHeader03[0]['C177']" :visible="(lstHeader03[0]['C177']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C178" :caption="lstHeader03[0]['C178']" :visible="(lstHeader03[0]['C178']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C179" :caption="lstHeader03[0]['C179']" :visible="(lstHeader03[0]['C179']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C180" :caption="lstHeader03[0]['C180']" :visible="(lstHeader03[0]['C180']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C181" :caption="lstHeader03[0]['C181']" :visible="(lstHeader03[0]['C181']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C182" :caption="lstHeader03[0]['C182']" :visible="(lstHeader03[0]['C182']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C183" :caption="lstHeader03[0]['C183']" :visible="(lstHeader03[0]['C183']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C184" :caption="lstHeader03[0]['C184']" :visible="(lstHeader03[0]['C184']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C185" :caption="lstHeader03[0]['C185']" :visible="(lstHeader03[0]['C185']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C186" :caption="lstHeader03[0]['C186']" :visible="(lstHeader03[0]['C186']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C187" :caption="lstHeader03[0]['C187']" :visible="(lstHeader03[0]['C187']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C188" :caption="lstHeader03[0]['C188']" :visible="(lstHeader03[0]['C188']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C189" :caption="lstHeader03[0]['C189']" :visible="(lstHeader03[0]['C189']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C190" :caption="lstHeader03[0]['C190']" :visible="(lstHeader03[0]['C190']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C191" :caption="lstHeader03[0]['C191']" :visible="(lstHeader03[0]['C191']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C192" :caption="lstHeader03[0]['C192']" :visible="(lstHeader03[0]['C192']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C193" :caption="lstHeader03[0]['C193']" :visible="(lstHeader03[0]['C193']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C194" :caption="lstHeader03[0]['C194']" :visible="(lstHeader03[0]['C194']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C195" :caption="lstHeader03[0]['C195']" :visible="(lstHeader03[0]['C195']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C196" :caption="lstHeader03[0]['C196']" :visible="(lstHeader03[0]['C196']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C197" :caption="lstHeader03[0]['C197']" :visible="(lstHeader03[0]['C197']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C198" :caption="lstHeader03[0]['C198']" :visible="(lstHeader03[0]['C198']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />
                          <DxColumn data-field="C199" :caption="lstHeader03[0]['C199']" :visible="(lstHeader03[0]['C199']!=null)" data-type="number" format="###,###,##0.0" :allow-editing="false" width="70" css-class="cell-align-right" />                          
                          <DxColumn
                            data-field="-"
                            :caption="'-'"
                            data-type="string"
                            :allow-editing="false"                     
                            css-class="cell-align-left"
                          />            
                          <DxEditing mode="cell" :allow-updating="true" startEditAction="dblClick" />
                          <DxSelection mode="multiple" show-check-boxes-mode="none" />
                          <DxKeyboardNavigation :edit-on-key-press="true" />
                          <template #check-yn-template="{ data }">
                            <DxCheckBox :value="data.value === 'Y' ? true : false" @valueChanged="valueChanged($event, data.column.dataField, data.data)" />
                          </template>
                        </DxDataGrid>
                      </v-col>
                    </v-row>
                  </v-card>
                </v-col>
              </v-row>  
            </v-card>                       
          </v-col>
        </v-row>
      </v-col>
    </v-row>    
    <free-item-dialog ref="refFreeItemDialog" @callBackData="callBackFreeItem"></free-item-dialog>  
    <confirm-dialog ref="confirmDialog" @onConfirm="onClickButton('btnAgreeCF')"></confirm-dialog>
    <alert-dialog ref="alertDialog"></alert-dialog>
    
  </v-container>
</template>

<script>
import CellGridTextField from "@/components/table/CellGridTextField";
import CellGridSelect from "@/components/table/CellGridSelect";
import CellGridCheckbox from "@/components/table/CellGridCheckbox";
import CellGridDatePicker from "@/components/table/CellGridDatePicker";
import ConfirmDialog from "@/components/dialog/ConfirmDialog";
import AlertDialog from "@/components/dialog/AlertDialog";
import CostCenterDialog from "@/components/dialog/CostCenterDialog";
import FreeItemDialog from "@/components/dialog/FreeItemDialog";
import DateControlPicker from '@/components/control/DateControl';
export default {
  layout: "default",
  middleware: "user",

  components: {
    'date-control': DateControlPicker,
    CellGridTextField,
    CellGridSelect,
    CellGridCheckbox,
    CellGridDatePicker,
    ConfirmDialog,
    AlertDialog,
    FreeItemDialog,
    CostCenterDialog
  },
  data: () => ({
    dtMFrom:  "" ,
    dtMTo: "",
    dtDateFrom:"",
    dtDateTo:"",
    dtYFrom:"",
    dtYTo:"",
    dtWFrom:"",
    dtWTo:"",
    dtWDFFrom:"",
    dtWDFTo:"",
    isBegin1: 1,
    isBegin2: 1,
    dataList: {
      lstCompany1: [],
      lstOrderType: [],
      lstWeek01: [],   
      lstWeek02: [],    
      selectList:[],
      lstDefData: [], 
      selectedDatas:[]      
    },
    isShowMess: "N",
    selectedTab: "1",

    tab01: {      
      Company: "",    
      po_type: ""      
    },

    model_Adj: {
      item_search01: "",
      chkCheckAll1: false
    },
    dataGrid1: [],
    dataGrid2: [],
    dataGrid3: [],
    lstHeader01:[{}],
    lstHeader02:[{}],
    lstHeader03:[{}],
    limitHeight01: 200,
    limitHeight02: 200,
    height01: 200,
    height02: 200,
    objClick: "",
    cellDblClickgrdDetail01: {},
    nRows01: 0,
    nRows02: 0
  }),
  created() {
    /*TODO: */
   this.getCompany([this.user.PK]);
   this.LG_LST_9020010_v2(["ORDER_TYPE",'' , '']);       
   
  },

 watch: {   
   },
 
  mounted() {
    /*TODO: */
    this.getDefWeek(['']);
    let today = new Date();
    this.dtDateFrom = this._formatYYYYMM(today, "-") + "-01";
    this.dtDateTo = this._CurrentDate("-");    
    this.dtMFrom = new Date().toISOString().substr(0, 4) + "01" ;
    this.limitHeight1();
    this.limitHeight2();
    // for (var i = 53; i >= 1; i--)
    // {         
    //        this.dataList.lstWeek01.unshift({ CODEKEY:  [i.toString()], CODEDESC: ['Week ' +  i.toString()] });
    //        this.dataList.lstWeek02.unshift({ CODEKEY:  [i.toString()], CODEDESC: ['Week ' +  i.toString()] });                      
    // }  
  },
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    
  },
  methods: {
    
    onChangeYear(obj){
      if (obj == 1) 
      {
        this.LG_SEL_GET_WEEKS_BY_YEAR1([this.dtYFrom]);
      }
      else if (obj == 2) 
      {
        this.LG_SEL_GET_WEEKS_BY_YEAR2([this.dtYTo]);
      }
    },
    limitHeight1() {
      if (this.nRows01 > 25)
      {
        this.limitHeight01 =  this.windowHeight * 0.75;    
      }
      else
      {
        this.limitHeight01 =  this.windowHeight * 0.15 + this.nRows01 * this.windowHeight * 0.05;   
      }
      
    },
    limitHeight2() {
       if (this.nRows02 > 25)
      {
        this.limitHeight02 =  this.windowHeight * 0.75;    
      }
      else
      {
        this.limitHeight02 =  this.windowHeight * 0.15 + this.nRows02 * this.windowHeight * 0.05;   
      }    
    },
    onSelectionChanged({selectedRowKeys, selectedRowsData }) {
        this.selectList = selectedRowKeys;
        this.selectedDatas = selectedRowsData;
      },
    
    valueChanged(e, colName, data) {        
        const newValue = e.value ? 'Y' : 'N'
        this.changeValue(newValue, colName, data.PK, true)
      },

    changeValue(value, key, pk, isModified) {
        this.dataGrid1.map((item, index) => {
          if(item.PK === pk) {
            this.$set(item, key, value)
            if(isModified && item.PK && item._rowstatus != 'i') {
              item._rowstatus = "u";
            }
          }
        })
      },

  

    onClickButton(obj) {
      switch (obj) {      
        case "btnSearch01":
            this.getHeader01([this.dtMFrom, this.dtMTo ]);
            this.getDataGrid01([this.dtMFrom, this.dtMTo, this.tab01.Company, this.tab01.po_type]);
            
        break; 
        case "btnSearch02":
            this.getHeader02([this.dtWFrom, this.dtYFrom, this.dtWTo, this.dtYTo]);
            this.getDataGrid02([this.dtWFrom, this.dtYFrom, this.dtWTo, this.dtYTo, this.tab01.Company, this.tab01.po_type]);
        break;  
        case "btnSearch03":
            this.getHeader03([this.dtDateFrom.replace(/-/g, ""), this.dtDateTo.replace(/-/g, "") ]);
            this.getDataGrid03([this.dtDateFrom.replace(/-/g, ""), this.dtDateTo.replace(/-/g, ""), this.tab01.Company, this.tab01.po_type]);
        break; 
       
         
        case "btnAgreeCF":
        
          break;       
      }
    },
  
    generateRowID() {
      return (
        Math.floor(Math.random() * 10000000000).toString(16) +
        "-" +
        Math.floor(Math.random() * 10000000000).toString(16) +
        "-" +
        Math.floor(Math.random() * 10000000000).toString(16) +
        "-" +
        new Date().getTime().toString()
      );
    },
    callBackLogisticCode(objData) {},
    callBackFreeItem(objData) {
      if (objData) {
        objData.forEach(item => {
          let insertRow = {};
          insertRow.ITEM_CODE = item.ITEM_CODE;
          insertRow.ITEM_NAME = item.ITEM_NAME;
          insertRow.UOM = item.UOM;
          insertRow.STOCK_QTY = "0";
          //insertRow.TLG_SA_STOCK_EVAL_M_PK = this.model_Right.PK;
          insertRow.TLG_IT_ITEM_PK = item.TLG_IT_ITEM_PK;
          insertRow._rowstatus = "INSERT";
          insertRow.RowID = this.generateRowID();
          this.dataGrid1.unshift(insertRow);
        });
      }
    },
    
    onRowPrepared({ data, rowElement, rowType }) {      
      if(rowType === "data") {
        if(data.ISTOTAL === 1) {
          rowElement.style.fontWeight = "bold"
          rowElement.style.background = "#FFECD9";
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
    getCompany(paramsData) {      
      this.isProcessing = true     
      this.$axios.$post("dso/callproc", { proc: "sys_sel_list_company", para: paramsData })
        .then((res) => {
          if(res.data && res.data.length) {
            this.dataList.lstCompany1 = res.data;
            if (this.dataList.lstCompany1.length > 0) {
            this.tab01.Company = this.dataList.lstCompany1[0]["PK"];
            //this.onChangeField("lstCompany1");
          }
          } else {
            this.dataList.lstCompany1 = []
          }                        
        })
        .catch((e) => {
          this.showNotification('danger', this.$t('error_occurs'), e.message)
        })
        .then(() => {
         this.isProcessing = false
        })             
    },   
    getHeader01(paramsData) {      
      //this.isProcessing = true              
      this.$axios.$post("dso/callproc", { proc: "LG_PRO_9020010_v2_1", para: paramsData })
        .then((res) => {
          if(res.data && res.data.length) {
            this.lstHeader01 = res.data;
          }                        
        })
        .catch((e) => {
          this.showNotification('danger', this.$t('error_occurs'), e.message)
        })
        .then(() => {
        // this.isProcessing = false
        })             
    }, 
    getHeader02(paramsData) {      
      //this.isProcessing = true              
      this.$axios.$post("dso/callproc", { proc: "LG_PRO_9020010_v2_2", para: paramsData })
        .then((res) => {
          if(res.data && res.data.length) {
            this.lstHeader02 = res.data;
          }                        
        })
        .catch((e) => {
          this.showNotification('danger', this.$t('error_occurs'), e.message)
        })
        .then(() => {
        // this.isProcessing = false
        })             
    }, 
    getHeader03(paramsData) {      
      //this.isProcessing = true              
      this.$axios.$post("dso/callproc", { proc: "LG_PRO_9020010_v2_3", para: paramsData })
        .then((res) => {
          if(res.data && res.data.length) {
            this.lstHeader03 = res.data;
          }                        
        })
        .catch((e) => {
          this.showNotification('danger', this.$t('error_occurs'), e.message)
        })
        .then(() => {
        // this.isProcessing = false
        })             
    },    
    getDataGrid01(paramsData) {      
      //this.isProcessing = true              
      this.$axios.$post("dso/callproc", { proc: "LG_SEL_9020010_v2_1", para: paramsData })
        .then((res) => {
          if(res.data && res.data.length) {
            this.dataGrid1 = res.data;  
            this.nRows01 =     res.data.length;     
          } 
          else
          {
            this.dataGrid1 = [];
            this.nRows01 = 0;
          }                     
          this.limitHeight1();  
        })
        .catch((e) => {
          this.showNotification('danger', this.$t('error_occurs'), e.message)
        })
        .then(() => {
        // this.isProcessing = false
        })             
    }, 
    getDataGrid02(paramsData) {      
      //this.isProcessing = true              
      this.$axios.$post("dso/callproc", { proc: "LG_SEL_9020010_v2_2", para: paramsData })
        .then((res) => {
          if(res.data && res.data.length) {
            this.dataGrid2 = res.data;           
            this.nRows02 = res.data.length;
          }
          else
          {
            this.nRows02 = 0;
          }
          this.limitHeight2();
        })
        .catch((e) => {
          this.showNotification('danger', this.$t('error_occurs'), e.message)
        })
        .then(() => {
        // this.isProcessing = false
        })             
    }, 
    getDataGrid03(paramsData) {      
      //this.isProcessing = true              
      this.$axios.$post("dso/callproc", { proc: "LG_SEL_9020010_v2_3", para: paramsData })
        .then((res) => {
          if(res.data && res.data.length) {
            this.dataGrid3 = res.data;           
          }                        
        })
        .catch((e) => {
          this.showNotification('danger', this.$t('error_occurs'), e.message)
        })
        .then(() => {
        // this.isProcessing = false
        })             
    }, 
    getDefWeek(paramsData) {      
      //this.isProcessing = true              
      this.$axios.$post("dso/callproc", { proc: "LG_SEL_9020010_v2_0", para: paramsData })
        .then((res) => {
          if(res.data && res.data.length) {
            // this.dataList.lstDefData = res.data; 
            // this.dtWFrom = this.dataList.lstWeek01[this.dataList.lstDefData[0]["WFROM"]]["CODEKEY"];                
            // this.dtWTo = this.dataList.lstWeek02[this.dataList.lstDefData[0]["WTO"]]["CODEKEY"];
            // this.dtYFrom = this.dataList.lstDefData[0]["YFROM"].toString();           
            // this.dtYTo = this.dataList.lstDefData[0]["YTO"].toString();         
            this.isBegin1 = 1;
            this.isBegin2 = 1;
            this.dataList.lstDefData = res.data; 
            this.dtWDFFrom = this.dataList.lstDefData[0]["WFROM"];                
            this.dtWDFTo = this.dataList.lstDefData[0]["WTO"];
            this.dtYFrom = this.dataList.lstDefData[0]["YFROM"].toString();           
            this.dtYTo = this.dataList.lstDefData[0]["YTO"].toString();   
            this.onChangeYear(1);
            this.onChangeYear(2);      
          }                        
        })
        .catch((e) => {
          this.showNotification('danger', this.$t('error_occurs'), e.message)
        })
        .then(() => {
        // this.isProcessing = false
        })             
    },   
         
        
    hasValue(value) {
      if (typeof value == "number") return true;
      else if (value == null || value == undefined || value == "null")
        return false;

      if (typeof value == "object") {
        for (var i = 0; i < value.length; i++) {
          if (value[i] == null || value[i] == undefined || value[i] == "null") {
            return false;
          }
        }
      } else if (typeof value == "string") {
        if (value == null || value == undefined || value == "null") {
          return false;
        }
      }
      return true;
    },
     /*NOTE: */
    async LG_SEL_GET_WEEKS_BY_YEAR1(_param) {
      const dso = {
        type: "list",
        selpro: "LG_SEL_GET_WEEKS_BY_YEAR2",
        para: _param,
      };
      this.dataList.lstWeek01 = [];
      this.dataList.lstWeek01 = await this._dsoCall(dso, "select", false);
      if (this.dataList.lstWeek01.length > 0) {
       
        if (this.isBegin1 === 1)
        {
          this.dtWFrom = this.dataList.lstWeek01[this.dtWDFFrom]["CODEKEY"];   
          this.isBegin1 = 0;
        }
        else{
          this.dtWFrom = this.dataList.lstWeek01[0]["CODEKEY"];
        }
            
      }    
    },
    async LG_SEL_GET_WEEKS_BY_YEAR2(_param) {
      const dso = {
        type: "list",
        selpro: "LG_SEL_GET_WEEKS_BY_YEAR2",
        para: _param,
      };
      this.dataList.lstWeek02 = [];
      this.dataList.lstWeek02 = await this._dsoCall(dso, "select", false);
      if (this.dataList.lstWeek02.length > 0) {
        if (this.isBegin2 === 1)
        {
          this.dtWTo = this.dataList.lstWeek02[this.dtWDFTo]["CODEKEY"];   
          this.isBegin2 = 0;
        }
        else{
          this.dtWTo = this.dataList.lstWeek02[0]["CODEKEY"];
        }
        
      }       
    },
    /*NOTE: */
    async LG_LST_9020010_v2(_param) {
      const dso = {
        type: "list",
        selpro: "LG_LST_9020010_v2",
        para: _param
      };
      switch (_param[0]) {           
        case "ORDER_TYPE":
          this.dataList.lstOrderType = await this._dsoCall(dso, "select", false);     
          this.dataList.lstOrderType.unshift({ CODEKEY: "", CODEDESC: "Select All" });             
          if (this.dataList.lstOrderType.length > 0) {
            this.tab01.columns = this.dataList.lstOrderType[0]["CODEKEY"];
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
