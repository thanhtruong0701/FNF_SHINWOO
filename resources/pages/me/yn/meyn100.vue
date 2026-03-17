<!-- ================================================================= BEGIN DESIGN LAYOUT======================================================================================= -->
<template>
  <v-container fluid class="py-0 px-1" v-resize="onResize">
    <v-card flat>
      <v-row dense align="center">
        <v-col cols="2">
          <BaseSelect
            :label="$t('machine')"
            v-model="lst_line"
            :lstData="lst_line_data"
            item-text="NAME"
            item-value="CODE"
            :disabled="isProcessing"
          />
        </v-col>
        <v-col cols="2" class="text-left">
          <v-btn
            text
            :loading="isProcessing"
            :color="currentTheme"
          >
            <template v-slot:loader>
              <span class="custom-loader">
                <v-icon :color="currentTheme">mdi-cached</v-icon>
              </span>
            </template>
          </v-btn>
        </v-col>
        
        <v-col cols="12">
          <div class="d-flex align-center justify-center w-100 px-1">
            <table
              :key="key"
              style="width: 100%; height: 50%"
              border="1"
              cellspacing="0"
              cellspadding="0"              
            >
              <tbody>
                <tr class="primary-gradient font-weight-bold">
                  <td rowspan="3" colspan="2" style="text-align: center">
                    Item
                  </td>
                  <td rowspan="3" style="text-align: center">Unit</td>
                  <td colspan="9" style="text-align: center">
                    SPINNING M/C {{ lst_line }}
                  </td>
                </tr>
                <tr class="primary-gradient font-weight-bold">
                  <td colspan="4" style="text-align: center">4Cop</td>
                  <td colspan="5" style="text-align: center">6Cop</td>
                </tr>
                <tr class="primary-gradient">
                  <td style="text-align: center">{{ `${lst_line}1` }}</td>
                  <td style="text-align: center">{{ `${lst_line}2` }}</td>
                  <td style="text-align: center">{{ `${lst_line}3` }}</td>
                  <td style="text-align: center">{{ `${lst_line}4` }}</td>
                  <td style="text-align: center">{{ `${lst_line}5` }}</td>
                  <td style="text-align: center">{{ `${lst_line}6` }}</td>
                  <td style="text-align: center">{{ `${lst_line}7` }}</td>
                  <td style="text-align: center">{{ `${lst_line}8` }}</td>
                  <td style="text-align: center">{{ `${lst_line}9` }}</td>
                </tr>
                <tr v-for="(item, idx) in rows" :key="idx" class="primary-gradient">
                  <td
                    style="text-align: center;" class="font-weight-bold"
                    v-if="item.idx == getRowspan(item).start"
                    width="150"
                    :rowspan="getRowspan(item).rowspan"
                    :colspan="item.col2 == '' ? 2 : 1"
                  >
                    {{ item.col1 }}
                  </td>
                  <td
                    style="text-align: center" class=""
                    v-if="item.col2 != ''"
                    width="80"
                  >
                    {{ item.col2 }}
                  </td>
                  <td style="text-align: center" width="50" class="">{{ item.col3 }}</td>
                  <td                    
                    :style="`text-align: center; font-size: 12pt; ${(item.col4.stats == 'c' ? 'background-color: #c4fac0 !important' : 'background-color: white !important')}; ${renderBorder(item.idx, 'col4')}`"
                    width="20"                    
                  >
                    {{ item.col4.val }}
                  </td>
                  <td
                    :style="`text-align: center; font-size: 12pt; ${(item.col5.stats == 'c' ? 'background-color: #c4fac0 !important' : 'background-color: white !important')}; ${renderBorder(item.idx, 'col5')}`"
                    width="20"
                  >
                    {{ item.col5.val }}
                  </td>
                  <td
                    :style="`text-align: center; font-size: 12pt; ${(item.col6.stats == 'c' ? 'background-color: #c4fac0 !important' : 'background-color: white !important')}; ${renderBorder(item.idx, 'col6')}`"
                    width="20"
                  >
                    {{ item.col6.val }}
                  </td>
                  <td
                    :style="`text-align: center; font-size: 12pt; ${(item.col7.stats == 'c' ? 'background-color: #c4fac0 !important' : 'background-color: white !important')}; ${renderBorder(item.idx, 'col7')}`"
                    width="20"
                  >
                    {{ item.col7.val }}
                  </td>
                  <td
                    :style="`text-align: center; font-size: 12pt; ${(item.col8.stats == 'c' ? 'background-color: #c4fac0 !important' : 'background-color: white !important')}; ${renderBorder(item.idx, 'col8')}`"
                    width="20"
                  >
                    {{ item.col8.val }}
                  </td>
                  <td
                    :style="`text-align: center; font-size: 12pt; ${(item.col9.stats == 'c' ? 'background-color: #c4fac0 !important' : 'background-color: white !important')}; ${renderBorder(item.idx, 'col9')}`"
                    width="20"
                  >
                    {{ item.col9.val }}
                  </td>
                  <td
                    :style="`text-align: center; font-size: 12pt; ${(item.col10.stats == 'c' ? 'background-color: #c4fac0 !important' : 'background-color: white !important')}; ${renderBorder(item.idx, 'col10')}`"
                    width="20"
                  >
                    {{ item.col10.val }}
                  </td>
                  <td
                    :style="`text-align: center; font-size: 12pt; ${(item.col11.stats == 'c' ? 'background-color: #c4fac0 !important' : 'background-color: white !important')}; ${renderBorder(item.idx, 'col11')}`"
                    width="20"
                  >
                    {{ item.col11.val }}
                  </td>
                  <td
                    :style="`text-align: center; font-size: 12pt; ${(item.col12.stats == 'c' ? 'background-color: #c4fac0 !important' : 'background-color: white !important')}; ${renderBorder(item.idx, 'col12')}`"
                    width="20"
                  >
                    {{ item.col12.val }}
                  </td>
                </tr>

                <tr v-for="(item) in wdSpeedArr" :key="item.key" class="primary-gradient">
                  <td
                    style="text-align: center;" class="font-weight-bold"
                    width="150"
                    v-if="item.idx == getRowspan2(item, wdSpeedArr).start"
                    :rowspan="getRowspan2(item, wdSpeedArr).rowspan"
                    :colspan="item.itemName2 == '' ? 2 : 1"
                  >
                    {{ item.itemName1 }}
                  </td>
                  <td style="text-align: center" width="80">{{ item.itemName2 }}</td>
                  <td style="text-align: center" width="50" class="">{{ item.unit }}</td>

                  <!-- COP4 - POSNUM 0 -->
                  <td width="20" >
                    <table cellspacing="0" cellspadding="0" style="width: 100%; min-height: 25px;">
                      <tr>
                        <td 
                          :id="col"
                          v-for="col in 1" :key="col" 
                          :style="`
                            text-align: center; font-size: 12pt;    
                            background-color: white;
                            width: 100%;`"
                          >
                            {{ col === 1 ? item.col1 : '' }}
                          </td>                        
                      </tr>
                    </table>                    
                  </td>    

                  <!-- COP4 - POSNUM 1 -->
                  <td width="20">
                    <table cellspacing="0" cellspadding="0" style="width: 100%; min-height: 25px;">
                      <tr>
                        <td 
                          :id="col"
                          v-for="col in 1" :key="col" 
                          :style="`
                            text-align: center; font-size: 12pt;
                            background-color: white;
                            width: 100%;`"
                          >
                            {{ col === 1 ? item.col2 : '' }}
                          </td>                        
                      </tr>
                    </table>                    
                  </td>
                  
                  <!-- COP4 - POSNUM 2 -->
                  <td width="20" >
                    <table cellspacing="0" cellspadding="0" style="width: 100%; min-height: 25px;">
                      <tr>
                        <td 
                          :id="col"
                          v-for="col in 1" :key="col" 
                          :style="`
                            text-align: center; font-size: 12pt;
                            background-color: white;
                            width: 100%;`"
                          >
                            {{ col === 1 ? item.col3 : '' }}
                          </td>                        
                      </tr>
                    </table>                    
                  </td>

                  <!-- COP4 - POSNUM 3 -->
                  <td width="20" >
                    <table cellspacing="0" cellspadding="0" style="width: 100%; min-height: 25px;">
                      <tr>
                        <td 
                          :id="col"
                          v-for="col in 1" :key="col" 
                          :style="`
                            text-align: center; font-size: 12pt;
                            background-color: white;
                            width: 100%;`"
                          >
                            {{ col === 1 ? item.col4 : '' }}
                          </td>                        
                      </tr>
                    </table>                    
                  </td>

                  <!-- COP6 - POSNUM 0 -->
                  <td width="20" >
                    <table cellspacing="0" cellspadding="0" style="width: 100%; min-height: 25px;">
                      <tr>
                        <td 
                          :id="col"
                          v-for="col in 1" :key="col" 
                          :style="`
                            text-align: center; font-size: 12pt;
                            background-color: white;
                            width: 50%;`"
                          >
                            {{ col === 1 ? item.col5 : '' }}
                          </td>                        
                      </tr>
                    </table>                    
                  </td>

                  <!-- COP6 - POSNUM 1 -->
                  <td width="20" >
                    <table cellspacing="0" cellspadding="0" style="width: 100%; min-height: 25px;">
                      <tr>
                        <td 
                          :id="col"
                          v-for="col in 1" :key="col" 
                          :style="`
                            text-align: center; font-size: 12pt;
                            background-color: white;
                            width: 50%;`"
                          >
                            {{ col === 1 ? item.col6 : '' }}
                          </td>                        
                      </tr>
                    </table>                    
                  </td>

                  <!-- COP6 - POSNUM 2 -->
                  <td width="20" >
                    <table cellspacing="0" cellspadding="0" style="width: 100%; min-height: 25px;">
                      <tr>
                        <td 
                          :id="col"
                          v-for="col in 1" :key="col" 
                          :style="`
                            text-align: center; font-size: 12pt;
                            background-color: white;
                            width: 50%;`"
                          >
                            {{ col === 1 ? item.col7 : '' }}
                          </td>                        
                      </tr>
                    </table>                    
                  </td>

                  <!-- COP6 - POSNUM 3 -->
                  <td width="20" >
                    <table cellspacing="0" cellspadding="0" style="width: 100%; min-height: 25px;">
                      <tr>
                        <td 
                          :id="col"
                          v-for="col in 1" :key="col" 
                          :style="`
                            text-align: center; font-size: 12pt;
                            background-color: white;
                            width: 50%;`"
                          >
                            {{ col === 1 ? item.col8 : '' }}
                          </td>                        
                      </tr>
                    </table>                    
                  </td>

                  <!-- COP6 - POSNUM 4 -->
                  <td width="20" >
                    <table cellspacing="0" cellspadding="0" style="width: 100%; min-height: 25px;">
                      <tr>
                        <td 
                          :id="col"
                          v-for="col in 1" :key="col" 
                          :style="`
                            text-align: center; font-size: 12pt;
                            background-color: white;
                            width: 50%;`"
                          >
                            {{ col === 1 ? item.col9 : '' }}
                          </td>                        
                      </tr>
                    </table>                    
                  </td>
                </tr>

                <tr v-for="(item) in winderSpeedArr" :key="item.key" class="primary-gradient">
                  <td
                    style="text-align: center;" class="font-weight-bold"
                    width="150"
                    v-if="item.idx == getRowspan2(item, winderSpeedArr).start"
                    :rowspan="getRowspan2(item, winderSpeedArr).rowspan"
                    :colspan="item.itemName2 == '' ? 2 : 1"
                  >
                    {{ item.itemName1 }}
                  </td>
                  <td style="text-align: center" width="80">{{ item.itemName2 }}</td>
                  <td style="text-align: center" width="50" class="">{{ item.unit }}</td>

                  <!-- COP4 - POSNUM 1 -->
                  <td width="20" >
                    <table cellspacing="0" cellspadding="0" style="width: 100%; min-height: 25px;">
                      <tr>
                        <td 
                          :id="col"
                          v-for="col in 1" :key="col" 
                          :style="`
                            text-align: center; font-size: 12pt;    
                            background-color: white;
                            width: 100%;`"
                          >
                            {{ col === 1 ? item.col1 : '' }}
                          </td>                        
                      </tr>
                    </table>                    
                  </td>    

                  <!-- COP4 - POSNUM 2 -->
                  <td width="20">
                    <table cellspacing="0" cellspadding="0" style="width: 100%; min-height: 25px;">
                      <tr>
                        <td 
                          :id="col"
                          v-for="col in 1" :key="col" 
                          :style="`
                            text-align: center; font-size: 12pt;
                            background-color: white;
                            width: 100%;`"
                          >
                            {{ col === 1 ? item.col2 : '' }}
                          </td>                        
                      </tr>
                    </table>                    
                  </td>
                  
                  <!-- COP4 - POSNUM 3 -->
                  <td width="20" >
                    <table cellspacing="0" cellspadding="0" style="width: 100%; min-height: 25px;">
                      <tr>
                        <td 
                          :id="col"
                          v-for="col in 1" :key="col" 
                          :style="`
                            text-align: center; font-size: 12pt;
                            background-color: white;
                            width: 100%;`"
                          >
                            {{ col === 1 ? item.col3 : '' }}
                          </td>                        
                      </tr>
                    </table>                    
                  </td>

                  <!-- COP4 - POSNUM 4 -->
                  <td width="20" >
                    <table cellspacing="0" cellspadding="0" style="width: 100%; min-height: 25px;">
                      <tr>
                        <td 
                          :id="col"
                          v-for="col in 1" :key="col" 
                          :style="`
                            text-align: center; font-size: 12pt;
                            background-color: white;
                            width: 100%;`"
                          >
                            {{ col === 1 ? item.col4 : '' }}
                          </td>                        
                      </tr>
                    </table>                    
                  </td>

                  <!-- COP6 - POSNUM 1 -->
                  <td width="20" >
                    <table cellspacing="0" cellspadding="0" style="width: 100%; min-height: 25px;">
                      <tr>
                        <td 
                          :id="col"
                          v-for="col in 2" :key="col" 
                          :style="`
                            text-align: center; font-size: 12pt;
                            background-color: white;
                            width: 50%;
                            ${ col === 1 ? 'border-right: 1px solid black;' : 'border-bottom: 1px solid rgb(250, 250, 250);'};`"
                          >
                            {{ col === 1 ? item.col5 : item.col52 }}
                          </td>                        
                      </tr>
                    </table>                    
                  </td>

                  <!-- COP6 - POSNUM 3 -->
                  <td width="20" >
                    <table cellspacing="0" cellspadding="0" style="width: 100%; min-height: 25px;">
                      <tr>
                        <td 
                          :id="col"
                          v-for="col in 2" :key="col" 
                          :style="`
                            text-align: center; font-size: 12pt;
                            background-color: white;
                            width: 50%;
                            ${ col === 1 ? 'border-right: 1px solid black;' : 'border-bottom: 1px solid rgb(250, 250, 250);'};`"
                          >
                            {{ col === 1 ? item.col6 : item.col62 }}
                          </td>                        
                      </tr>
                    </table>                    
                  </td>

                  <!-- COP6 - POSNUM 5 -->
                  <td width="20" >
                    <table cellspacing="0" cellspadding="0" style="width: 100%; min-height: 25px;">
                      <tr>
                        <td 
                          :id="col"
                          v-for="col in 2" :key="col" 
                          :style="`
                            text-align: center; font-size: 12pt;
                            background-color: white;
                            width: 50%;
                            ${ col === 1 ? 'border-right: 1px solid black;' : 'border-bottom: 1px solid rgb(250, 250, 250);'};`"
                          >
                            {{ col === 1 ? item.col7 : item.col72 }}
                          </td>                        
                      </tr>
                    </table>                    
                  </td>

                  <!-- COP6 - POSNUM 7 -->
                  <td width="20" >
                    <table cellspacing="0" cellspadding="0" style="width: 100%; min-height: 25px;">
                      <tr>
                        <td 
                          :id="col"
                          v-for="col in 2" :key="col" 
                          :style="`
                            text-align: center; font-size: 12pt;
                            background-color: white;
                            width: 50%;
                            ${ col === 1 ? 'border-right: 1px solid black;' : 'border-bottom: 1px solid rgb(250, 250, 250);'};`"
                          >
                            {{ col === 1 ? item.col8 : item.col82 }}
                          </td>                        
                      </tr>
                    </table>                    
                  </td>

                  <!-- COP6 - POSNUM 9 -->
                  <td width="20" >
                    <table cellspacing="0" cellspadding="0" style="width: 100%; min-height: 25px;">
                      <tr>
                        <td 
                          :id="col"
                          v-for="col in 2" :key="col" 
                          :style="`
                            text-align: center; font-size: 12pt;
                            background-color: white;
                            width: 50%;
                            ${ col === 1 ? 'border-right: 1px solid black;' : 'border-bottom: 1px solid rgb(250, 250, 250);'};`"
                          >
                            {{ col === 1 ? item.col9 : item.col92 }}
                          </td>                        
                      </tr>
                    </table>                    
                  </td>
                </tr>

                <tr v-for="(item) in throughputArr" :key="item.key" class="primary-gradient">
                  <td
                    style="text-align: center;" class="font-weight-bold"
                    width="150"
                    v-if="item.idx == getRowspan2(item, throughputArr).start"
                    :rowspan="getRowspan2(item, throughputArr).rowspan"
                    :colspan="item.itemName2 == '' ? 2 : 1"
                  >
                    {{ item.itemName1 }}
                  </td>
                  <!-- <td style="text-align: center" width="80">{{ item.itemName2 }}</td> -->
                  <td style="text-align: center" width="50" class="">{{ item.unit }}</td>

                  <!-- COP4 - POSNUM 1 -->
                  <td width="20" >
                    <table cellspacing="0" cellspadding="0" style="width: 100%; min-height: 25px;">
                      <tr>
                        <td 
                          :id="col"
                          v-for="col in 1" :key="col" 
                          :style="`
                            text-align: center; font-size: 12pt;    
                            background-color: white;
                            width: 100%;`"
                          >
                            {{ col === 1 ? item.col1 : '' }}
                          </td>                        
                      </tr>
                    </table>                    
                  </td>    

                  <!-- COP4 - POSNUM 2 -->
                  <td width="20">
                    <table cellspacing="0" cellspadding="0" style="width: 100%; min-height: 25px;">
                      <tr>
                        <td 
                          :id="col"
                          v-for="col in 1" :key="col" 
                          :style="`
                            text-align: center; font-size: 12pt;
                            background-color: white;
                            width: 100%;`"
                          >
                            {{ col === 1 ? item.col2 : '' }}
                          </td>                        
                      </tr>
                    </table>                    
                  </td>
                  
                  <!-- COP4 - POSNUM 3 -->
                  <td width="20" >
                    <table cellspacing="0" cellspadding="0" style="width: 100%; min-height: 25px;">
                      <tr>
                        <td 
                          :id="col"
                          v-for="col in 1" :key="col" 
                          :style="`
                            text-align: center; font-size: 12pt;
                            background-color: white;
                            width: 100%;`"
                          >
                            {{ col === 1 ? item.col3 : '' }}
                          </td>                        
                      </tr>
                    </table>                    
                  </td>

                  <!-- COP4 - POSNUM 4 -->
                  <td width="20" >
                    <table cellspacing="0" cellspadding="0" style="width: 100%; min-height: 25px;">
                      <tr>
                        <td 
                          :id="col"
                          v-for="col in 1" :key="col" 
                          :style="`
                            text-align: center; font-size: 12pt;
                            background-color: white;
                            width: 100%;`"
                          >
                            {{ col === 1 ? item.col4 : '' }}
                          </td>                        
                      </tr>
                    </table>                    
                  </td>

                  <!-- COP6 - POSNUM 1 -->
                  <td width="20" >
                    <table cellspacing="0" cellspadding="0" style="width: 100%; min-height: 25px;">
                      <tr>
                        <td 
                          :id="col"
                          v-for="col in 1" :key="col" 
                          :style="`
                            text-align: center; font-size: 12pt;
                            background-color: white;
                            width: 50%;`"
                          >
                            {{ col === 1 ? item.col5 : '' }}
                          </td>                        
                      </tr>
                    </table>                    
                  </td>

                  <!-- COP6 - POSNUM 3 -->
                  <td width="20" >
                    <table cellspacing="0" cellspadding="0" style="width: 100%; min-height: 25px;">
                      <tr>
                        <td 
                          :id="col"
                          v-for="col in 1" :key="col" 
                          :style="`
                            text-align: center; font-size: 12pt;
                            background-color: white;
                            width: 50%;`"
                          >
                            {{ col === 1 ? item.col6 : '' }}
                          </td>                        
                      </tr>
                    </table>                    
                  </td>

                  <!-- COP6 - POSNUM 5 -->
                  <td width="20" >
                    <table cellspacing="0" cellspadding="0" style="width: 100%; min-height: 25px;">
                      <tr>
                        <td 
                          :id="col"
                          v-for="col in 1" :key="col" 
                          :style="`
                            text-align: center; font-size: 12pt;
                            background-color: white;
                            width: 50%;`"
                          >
                            {{ col === 1 ? item.col7 : '' }}
                          </td>                        
                      </tr>
                    </table>                    
                  </td>

                  <!-- COP6 - POSNUM 7 -->
                  <td width="20" >
                    <table cellspacing="0" cellspadding="0" style="width: 100%; min-height: 25px;">
                      <tr>
                        <td 
                          :id="col"
                          v-for="col in 1" :key="col" 
                          :style="`
                            text-align: center; font-size: 12pt;
                            background-color: white;
                            width: 50%;`"
                          >
                            {{ col === 1 ? item.col8 : '' }}
                          </td>                        
                      </tr>
                    </table>                    
                  </td>

                  <!-- COP6 - POSNUM 9 -->
                  <td width="20" >
                    <table cellspacing="0" cellspadding="0" style="width: 100%; min-height: 25px;">
                      <tr>
                        <td 
                          :id="col"
                          v-for="col in 1" :key="col" 
                          :style="`
                            text-align: center; font-size: 12pt;
                            background-color: white;
                            width: 50%;`"
                          >
                            {{ col === 1 ? item.col9 : '' }}
                          </td>                        
                      </tr>
                    </table>                    
                  </td>
                </tr>

                <tr v-for="(item) in grSpeedArr" :key="item.key" class="primary-gradient">
                  <td
                    style="text-align: center;" class="font-weight-bold"
                    width="150"
                    v-if="item.idx == getRowspan2(item, grSpeedArr).start"
                    :rowspan="getRowspan2(item, grSpeedArr).rowspan"
                    :colspan="item.itemName2 == '' ? 2 : 1"
                  >
                    {{ item.itemName1 }}
                  </td>
                  <td style="text-align: center" width="80">{{ item.itemName2 }}</td>
                  <td style="text-align: center" width="50" class="">{{ item.unit }}</td>

                  <!-- COP4 - POSNUM 1 -->
                  <td width="20" >
                    <table cellspacing="0" cellspadding="0" style="width: 100%; min-height: 25px;">
                      <tr>
                        <td 
                          :id="col"
                          v-for="col in 2" :key="col" 
                          :style="`
                            text-align: center; font-size: 12pt;    
                            background-color: white;
                            width: 50%;                    
                            ${ col === 1 ? 'border-right: 1px solid black;' : 'border-bottom: 1px solid rgb(250, 250, 250);'};`"
                          >
                            {{ col === 1 ? item.posnum1 : item.posnum12 }}
                          </td>                        
                      </tr>
                    </table>                    
                  </td>    

                  <!-- COP4 - POSNUM 2 -->
                  <td width="20" >
                    <table cellspacing="0" cellspadding="0" style="width: 100%; min-height: 25px;">
                      <tr>
                        <td 
                          :id="col"
                          v-for="col in 2" :key="col" 
                          :style="`
                            text-align: center; font-size: 12pt;
                            background-color: white;
                            width: 50%;
                            ${ col === 1 ? 'border-right: 1px solid black;' : 'border-bottom: 1px solid rgb(250, 250, 250);'};`"
                          >
                            {{ col === 1 ? item.posnum2 : item.posnum22 }}
                          </td>                        
                      </tr>
                    </table>                    
                  </td>
                  
                  <!-- COP4 - POSNUM 3 -->
                  <td width="20" >
                    <table cellspacing="0" cellspadding="0" style="width: 100%; min-height: 25px;">
                      <tr>
                        <td 
                          :id="col"
                          v-for="col in 2" :key="col" 
                          :style="`
                            text-align: center; font-size: 12pt;
                            background-color: white;
                            width: 50%;
                            ${ col === 1 ? 'border-right: 1px solid black;' : 'border-bottom: 1px solid rgb(250, 250, 250);'};`"
                          >
                            {{ col === 1 ? item.posnum3 : item.posnum32 }}
                          </td>                        
                      </tr>
                    </table>                    
                  </td>

                  <!-- COP4 - POSNUM 4 -->
                  <td width="20" >
                    <table cellspacing="0" cellspadding="0" style="width: 100%; min-height: 25px;">
                      <tr>
                        <td 
                          :id="col"
                          v-for="col in 2" :key="col" 
                          :style="`
                            text-align: center; font-size: 12pt;
                            background-color: white;
                            width: 50%;
                            ${ col === 1 ? 'border-right: 1px solid black;' : 'border-bottom: 1px solid rgb(250, 250, 250);'};`"
                          >
                            {{ col === 1 ? item.posnum4 : item.posnum42 }}
                          </td>                        
                      </tr>
                    </table>                    
                  </td>

                  <!-- COP6 - POSNUM 5 -->
                  <td width="20" >
                    <table cellspacing="0" cellspadding="0" style="width: 100%; min-height: 25px;">
                      <tr>
                        <td 
                          :id="col"
                          v-for="col in 2" :key="col" 
                          :style="`
                            text-align: center; font-size: 12pt;
                            background-color: white;
                            width: 50%;
                            ${ col === 1 ? 'border-right: 1px solid black;' : 'border-bottom: 1px solid rgb(250, 250, 250);'};`"
                          >
                            {{ col === 1 ? item.posnum5 : item.posnum52 }}
                          </td>                        
                      </tr>
                    </table>                    
                  </td>

                  <!-- COP6 - POSNUM 6 -->
                  <td width="20" >
                    <table cellspacing="0" cellspadding="0" style="width: 100%; min-height: 25px;">
                      <tr>
                        <td 
                          :id="col"
                          v-for="col in 2" :key="col" 
                          :style="`
                            text-align: center; font-size: 12pt;
                            background-color: white;
                            width: 50%;
                            ${ col === 1 ? 'border-right: 1px solid black;' : 'border-bottom: 1px solid rgb(250, 250, 250);'};`"
                          >
                            {{ col === 1 ? item.posnum6 : item.posnum62 }}
                          </td>                        
                      </tr>
                    </table>                    
                  </td>

                  <!-- COP6 - POSNUM 7 -->
                  <td width="20" >
                    <table cellspacing="0" cellspadding="0" style="width: 100%; min-height: 25px;">
                      <tr>
                        <td 
                          :id="col"
                          v-for="col in 2" :key="col" 
                          :style="`
                            text-align: center; font-size: 12pt;
                            background-color: white;
                            width: 50%;
                            ${ col === 1 ? 'border-right: 1px solid black;' : 'border-bottom: 1px solid rgb(250, 250, 250);'};`"
                          >
                            {{ col === 1 ? item.posnum7 : item.posnum72 }}
                          </td>                        
                      </tr>
                    </table>                    
                  </td>

                  <!-- COP6 - POSNUM 8 -->
                  <td width="20" >
                    <table cellspacing="0" cellspadding="0" style="width: 100%; min-height: 25px;">
                      <tr>
                        <td 
                          :id="col"
                          v-for="col in 2" :key="col" 
                          :style="`
                            text-align: center; font-size: 12pt;
                            background-color: white;
                            width: 50%;
                            ${ col === 1 ? 'border-right: 1px solid black;' : 'border-bottom: 1px solid rgb(250, 250, 250);'};`"
                          >
                            {{ col === 1 ? item.posnum8 : item.posnum82 }}
                          </td>                        
                      </tr>
                    </table>                    
                  </td>

                  <!-- COP6 - POSNUM 9 -->
                  <td width="20" >
                    <table cellspacing="0" cellspadding="0" style="width: 100%; min-height: 25px;">
                      <tr>
                        <td 
                          :id="col"
                          v-for="col in 2" :key="col" 
                          :style="`
                            text-align: center; font-size: 12pt;
                            background-color: white;
                            width: 50%;
                            ${ col === 1 ? 'border-right: 1px solid black;' : 'border-bottom: 1px solid rgb(250, 250, 250);'};`"
                          >
                            {{ col === 1 ? item.posnum9 : item.posnum92 }}
                          </td>                        
                      </tr>
                    </table>                    
                  </td>
                </tr> 

                <tr v-for="(item) in grTempArr" :key="item.key" class="primary-gradient">
                  <td
                    style="text-align: center;" class="font-weight-bold"
                    width="150"
                    v-if="item.idx == getRowspan2(item, grTempArr).start"
                    :rowspan="getRowspan2(item, grTempArr).rowspan"
                    :colspan="item.itemName2 == '' ? 2 : 1"
                  >
                    {{ item.itemName1 }}
                  </td>
                  <td style="text-align: center" width="80">{{ item.itemName2 }}</td>
                  <td style="text-align: center" width="50" class="">{{ item.unit }}</td>

                  <!-- COP4 - POSNUM 1 -->
                  <td width="20" >
                    <table cellspacing="0" cellspadding="0" style="width: 100%; min-height: 25px;">
                      <tr>
                        <td 
                          :id="col"
                          v-for="col in 2" :key="col" 
                          :style="`
                            text-align: center; font-size: 12pt;    
                            background-color: white;
                            width: 50%;                    
                            ${ col === 1 ? 'border-right: 1px solid black;' : 'border-bottom: 1px solid rgb(250, 250, 250);'};`"
                          >
                            {{ col === 1 ? item.posnum1 : item.posnum12 }}
                          </td>                        
                      </tr>
                    </table>                    
                  </td>                  

                  <!-- COP4 - POSNUM 2 -->
                  <td width="20" >
                    <table cellspacing="0" cellspadding="0" style="width: 100%; min-height: 25px;">
                      <tr>
                        <td 
                          :id="col"
                          v-for="col in 2" :key="col" 
                          :style="`
                            text-align: center; font-size: 12pt;
                            background-color: white;
                            width: 50%;
                            ${ col === 1 ? 'border-right: 1px solid black;' : 'border-bottom: 1px solid rgb(250, 250, 250);'};`"
                          >
                            {{ col === 1 ? item.posnum2 : item.posnum22 }}
                          </td>                        
                      </tr>
                    </table>                    
                  </td>

                  <!-- COP4 - POSNUM 3 -->
                  <td width="20" >
                    <table cellspacing="0" cellspadding="0" style="width: 100%; min-height: 25px;">
                      <tr>
                        <td 
                          :id="col"
                          v-for="col in 2" :key="col" 
                          :style="`
                            text-align: center; font-size: 12pt;
                            background-color: white;
                            width: 50%;
                            ${ col === 1 ? 'border-right: 1px solid black;' : 'border-bottom: 1px solid rgb(250, 250, 250);'};`"
                          >
                            {{ col === 1 ? item.posnum3 : item.posnum32 }}
                          </td>                        
                      </tr>
                    </table>                    
                  </td>

                  <!-- COP4 - POSNUM 4 -->
                  <td width="20" >
                    <table cellspacing="0" cellspadding="0" style="width: 100%; min-height: 25px;">
                      <tr>
                        <td 
                          :id="col"
                          v-for="col in 2" :key="col" 
                          :style="`
                            text-align: center; font-size: 12pt;
                            background-color: white;
                            width: 50%;
                            ${ col === 1 ? 'border-right: 1px solid black;' : 'border-bottom: 1px solid rgb(250, 250, 250);'};`"
                          >
                            {{ col === 1 ? item.posnum4 : item.posnum42 }}
                          </td>                        
                      </tr>
                    </table>                    
                  </td>

                  <!-- COP6 - POSNUM 5 -->
                  <td width="20" >
                    <table cellspacing="0" cellspadding="0" style="width: 100%; min-height: 25px;">
                      <tr>
                        <td 
                          :id="col"
                          v-for="col in 2" :key="col" 
                          :style="`
                            text-align: center; font-size: 12pt;
                            background-color: white;
                            width: 50%;
                            ${ col === 1 ? 'border-right: 1px solid black;' : 'border-bottom: 1px solid rgb(250, 250, 250);'};`"
                          >
                            {{ col === 1 ? item.posnum5 : item.posnum52 }}
                          </td>                        
                      </tr>
                    </table>                    
                  </td>

                  <!-- COP6 - POSNUM 6 -->
                  <td width="20" >
                    <table cellspacing="0" cellspadding="0" style="width: 100%; min-height: 25px;">
                      <tr>
                        <td 
                          :id="col"
                          v-for="col in 2" :key="col" 
                          :style="`
                            text-align: center; font-size: 12pt;
                            background-color: white;
                            width: 50%;
                            ${ col === 1 ? 'border-right: 1px solid black;' : 'border-bottom: 1px solid rgb(250, 250, 250);'};`"
                          >
                            {{ col === 1 ? item.posnum6 : item.posnum62 }}
                          </td>                        
                      </tr>
                    </table>                    
                  </td>

                  <!-- COP6 - POSNUM 7 -->
                  <td width="20" >
                    <table cellspacing="0" cellspadding="0" style="width: 100%; min-height: 25px;">
                      <tr>
                        <td 
                          :id="col"
                          v-for="col in 2" :key="col" 
                          :style="`
                            text-align: center; font-size: 12pt;
                            background-color: white;
                            width: 50%;
                            ${ col === 1 ? 'border-right: 1px solid black;' : 'border-bottom: 1px solid rgb(250, 250, 250);'};`"
                          >
                            {{ col === 1 ? item.posnum7 : item.posnum72 }}
                          </td>                        
                      </tr>
                    </table>                    
                  </td>

                  <!-- COP6 - POSNUM 8 -->
                  <td width="20" >
                    <table cellspacing="0" cellspadding="0" style="width: 100%; min-height: 25px;">
                      <tr>
                        <td 
                          :id="col"
                          v-for="col in 2" :key="col" 
                          :style="`
                            text-align: center; font-size: 12pt;
                            background-color: white;
                            width: 50%;
                            ${ col === 1 ? 'border-right: 1px solid black;' : 'border-bottom: 1px solid rgb(250, 250, 250);'};`"
                          >
                            {{ col === 1 ? item.posnum8 : item.posnum82 }}
                          </td>                        
                      </tr>
                    </table>                    
                  </td>
                  
                  <!-- COP6 - POSNUM 9 -->
                  <td width="20" >
                    <table cellspacing="0" cellspadding="0" style="width: 100%; min-height: 25px;">
                      <tr>
                        <td 
                          :id="col"
                          v-for="col in 2" :key="col" 
                          :style="`
                            text-align: center; font-size: 12pt;
                            background-color: white;
                            width: 50%;
                            ${ col === 1 ? 'border-right: 1px solid black;' : 'border-bottom: 1px solid rgb(250, 250, 250);'};`"
                          >
                            {{ col === 1 ? item.posnum9 : item.posnum92 }}
                          </td>                        
                      </tr>
                    </table>                    
                  </td>
                </tr>

                <tr v-for="(item) in orSpeedArr" :key="item.key" class="primary-gradient">
                  <td
                    style="text-align: center;" class="font-weight-bold"
                    width="150"
                    v-if="item.idx == getRowspan2(item, orSpeedArr).start"
                    :rowspan="getRowspan2(item, orSpeedArr).rowspan"
                    :colspan="item.itemName2 == '' ? 2 : 1"
                  >
                    {{ item.itemName1 }}
                  </td>
                  <!-- <td style="text-align: center" width="80">{{ item.itemName2 }}</td> -->
                  <td style="text-align: center" width="50" class="">{{ item.unit }}</td>

                  <!-- COP4 - POSNUM 1 -->
                  <td width="20" >
                    <table cellspacing="0" cellspadding="0" style="width: 100%; min-height: 25px;">
                      <tr>
                        <td 
                          :id="col"
                          v-for="col in 1" :key="col" 
                          :style="`
                            text-align: center; font-size: 12pt;    
                            background-color: white;
                            width: 100%;`"
                          >
                            {{ col === 1 ? item.col1 : '' }}
                          </td>                        
                      </tr>
                    </table>                    
                  </td>    

                  <!-- COP4 - POSNUM 2 -->
                  <td width="20">
                    <table cellspacing="0" cellspadding="0" style="width: 100%; min-height: 25px;">
                      <tr>
                        <td 
                          :id="col"
                          v-for="col in 1" :key="col" 
                          :style="`
                            text-align: center; font-size: 12pt;
                            background-color: white;
                            width: 100%;`"
                          >
                            {{ col === 1 ? item.col2 : '' }}
                          </td>                        
                      </tr>
                    </table>                    
                  </td>
                  
                  <!-- COP4 - POSNUM 3 -->
                  <td width="20" >
                    <table cellspacing="0" cellspadding="0" style="width: 100%; min-height: 25px;">
                      <tr>
                        <td 
                          :id="col"
                          v-for="col in 1" :key="col" 
                          :style="`
                            text-align: center; font-size: 12pt;
                            background-color: white;
                            width: 100%;`"
                          >
                            {{ col === 1 ? item.col3 : '' }}
                          </td>                        
                      </tr>
                    </table>                    
                  </td>

                  <!-- COP4 - POSNUM 4 -->
                  <td width="20" >
                    <table cellspacing="0" cellspadding="0" style="width: 100%; min-height: 25px;">
                      <tr>
                        <td 
                          :id="col"
                          v-for="col in 1" :key="col" 
                          :style="`
                            text-align: center; font-size: 12pt;
                            background-color: white;
                            width: 100%;`"
                          >
                            {{ col === 1 ? item.col4 : '' }}
                          </td>                        
                      </tr>
                    </table>                    
                  </td>

                  <!-- COP6 - POSNUM 1 -->
                  <td width="20" >
                    <table cellspacing="0" cellspadding="0" style="width: 100%; min-height: 25px;">
                      <tr>
                        <td 
                          :id="col"
                          v-for="col in 1" :key="col" 
                          :style="`
                            text-align: center; font-size: 12pt;
                            background-color: white;
                            width: 50%;`"
                          >
                            {{ col === 1 ? item.col5 : '' }}
                          </td>                        
                      </tr>
                    </table>                    
                  </td>

                  <!-- COP6 - POSNUM 2 -->
                  <td width="20" >
                    <table cellspacing="0" cellspadding="0" style="width: 100%; min-height: 25px;">
                      <tr>
                        <td 
                          :id="col"
                          v-for="col in 1" :key="col" 
                          :style="`
                            text-align: center; font-size: 12pt;
                            background-color: white;
                            width: 50%;`"
                          >
                            {{ col === 1 ? item.col6 : '' }}
                          </td>                        
                      </tr>
                    </table>                    
                  </td>

                  <!-- COP6 - POSNUM 3 -->
                  <td width="20" >
                    <table cellspacing="0" cellspadding="0" style="width: 100%; min-height: 25px;">
                      <tr>
                        <td 
                          :id="col"
                          v-for="col in 1" :key="col" 
                          :style="`
                            text-align: center; font-size: 12pt;
                            background-color: white;
                            width: 50%;`"
                          >
                            {{ col === 1 ? item.col7 : '' }}
                          </td>                        
                      </tr>
                    </table>                    
                  </td>

                  <!-- COP6 - POSNUM 4 -->
                  <td width="20" >
                    <table cellspacing="0" cellspadding="0" style="width: 100%; min-height: 25px;">
                      <tr>
                        <td 
                          :id="col"
                          v-for="col in 1" :key="col" 
                          :style="`
                            text-align: center; font-size: 12pt;
                            background-color: white;
                            width: 50%;`"
                          >
                            {{ col === 1 ? item.col8 : '' }}
                          </td>                        
                      </tr>
                    </table>                    
                  </td>

                  <!-- COP6 - POSNUM 9 -->
                  <td width="20" >
                    <table cellspacing="0" cellspadding="0" style="width: 100%; min-height: 25px;">
                      <tr>
                        <td 
                          :id="col"
                          v-for="col in 1" :key="col" 
                          :style="`
                            text-align: center; font-size: 12pt;
                            background-color: white;
                            width: 50%;`"
                          >
                            {{ col === 1 ? item.col9 : '' }}
                          </td>                        
                      </tr>
                    </table>                    
                  </td>
                </tr>

                <tr v-for="(item) in gpSpeedArr" :key="item.key" class="primary-gradient">
                  <td
                    style="text-align: center;" class="font-weight-bold"
                    width="150"
                    v-if="item.idx == getRowspan2(item, gpSpeedArr).start"
                    :rowspan="getRowspan2(item, gpSpeedArr).rowspan"
                    :colspan="item.itemName2 == '' ? 2 : 1"
                  >
                    {{ item.itemName1 }}
                  </td>
                  <!-- <td style="text-align: center" width="80">{{ item.itemName2 }}</td> -->
                  <td style="text-align: center" width="50" class="">{{ item.unit }}</td>

                  <!-- COP4 - POSNUM 1 -->
                  <td width="20" >
                    <table cellspacing="0" cellspadding="0" style="width: 100%; min-height: 25px;">
                      <tr>
                        <td 
                          :id="col"
                          v-for="col in 1" :key="col" 
                          :style="`
                            text-align: center; font-size: 12pt;    
                            background-color: white;
                            width: 100%;`"
                          >
                            {{ col === 1 ? item.col1 : '' }}
                          </td>                        
                      </tr>
                    </table>                    
                  </td>    

                  <!-- COP4 - POSNUM 2 -->
                  <td width="20">
                    <table cellspacing="0" cellspadding="0" style="width: 100%; min-height: 25px;">
                      <tr>
                        <td 
                          :id="col"
                          v-for="col in 1" :key="col" 
                          :style="`
                            text-align: center; font-size: 12pt;
                            background-color: white;
                            width: 100%;`"
                          >
                            {{ col === 1 ? item.col2 : '' }}
                          </td>                        
                      </tr>
                    </table>                    
                  </td>
                  
                  <!-- COP4 - POSNUM 3 -->
                  <td width="20" >
                    <table cellspacing="0" cellspadding="0" style="width: 100%; min-height: 25px;">
                      <tr>
                        <td 
                          :id="col"
                          v-for="col in 1" :key="col" 
                          :style="`
                            text-align: center; font-size: 12pt;
                            background-color: white;
                            width: 100%;`"
                          >
                            {{ col === 1 ? item.col3 : '' }}
                          </td>                        
                      </tr>
                    </table>                    
                  </td>

                  <!-- COP4 - POSNUM 4 -->
                  <td width="20" >
                    <table cellspacing="0" cellspadding="0" style="width: 100%; min-height: 25px;">
                      <tr>
                        <td 
                          :id="col"
                          v-for="col in 1" :key="col" 
                          :style="`
                            text-align: center; font-size: 12pt;
                            background-color: white;
                            width: 100%;`"
                          >
                            {{ col === 1 ? item.col4 : '' }}
                          </td>                        
                      </tr>
                    </table>                    
                  </td>

                  <!-- COP6 - POSNUM 1 -->
                  <td width="20" >
                    <table cellspacing="0" cellspadding="0" style="width: 100%; min-height: 25px;">
                      <tr>
                        <td 
                          :id="col"
                          v-for="col in 1" :key="col" 
                          :style="`
                            text-align: center; font-size: 12pt;
                            background-color: white;
                            width: 50%;`"
                          >
                            {{ col === 1 ? item.col5 : '' }}
                          </td>                        
                      </tr>
                    </table>                    
                  </td>

                  <!-- COP6 - POSNUM 2 -->
                  <td width="20" >
                    <table cellspacing="0" cellspadding="0" style="width: 100%; min-height: 25px;">
                      <tr>
                        <td 
                          :id="col"
                          v-for="col in 1" :key="col" 
                          :style="`
                            text-align: center; font-size: 12pt;
                            background-color: white;
                            width: 50%;`"
                          >
                            {{ col === 1 ? item.col6 : '' }}
                          </td>                        
                      </tr>
                    </table>                    
                  </td>

                  <!-- COP6 - POSNUM 3 -->
                  <td width="20" >
                    <table cellspacing="0" cellspadding="0" style="width: 100%; min-height: 25px;">
                      <tr>
                        <td 
                          :id="col"
                          v-for="col in 1" :key="col" 
                          :style="`
                            text-align: center; font-size: 12pt;
                            background-color: white;
                            width: 50%;`"
                          >
                            {{ col === 1 ? item.col7 : '' }}
                          </td>                        
                      </tr>
                    </table>                    
                  </td>

                  <!-- COP6 - POSNUM 4 -->
                  <td width="20" >
                    <table cellspacing="0" cellspadding="0" style="width: 100%; min-height: 25px;">
                      <tr>
                        <td 
                          :id="col"
                          v-for="col in 1" :key="col" 
                          :style="`
                            text-align: center; font-size: 12pt;
                            background-color: white;
                            width: 50%;`"
                          >
                            {{ col === 1 ? item.col8 : '' }}
                          </td>                        
                      </tr>
                    </table>                    
                  </td>

                  <!-- COP6 - POSNUM 5 -->
                  <td width="20" >
                    <table cellspacing="0" cellspadding="0" style="width: 100%; min-height: 25px;">
                      <tr>
                        <td 
                          :id="col"
                          v-for="col in 1" :key="col" 
                          :style="`
                            text-align: center; font-size: 12pt;
                            background-color: white;
                            width: 50%;`"
                          >
                            {{ col === 1 ? item.col9 : '' }}
                          </td>                        
                      </tr>
                    </table>                    
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </v-col>

        <!-- <v-col cols="12">
          <div class="d-flex align-center justify-center w-100 px-1">
            <table
              :key="key"
              style="width: 100%; height: 50%"
              border="1"
              cellspacing="0"
              cellspadding="0"              
            >
              <tbody>
                <tr class="primary-gradient font-weight-bold">
                  <td rowspan="3" colspan="2" style="text-align: center">
                    Item
                  </td>
                  <td rowspan="3" style="text-align: center">Unit</td>
                  <td colspan="9" style="text-align: center">
                    SPINNING M/C {{ lst_line }}
                  </td>
                </tr>
                <tr class="primary-gradient font-weight-bold">
                  <td colspan="4" style="text-align: center">4Cop</td>
                  <td colspan="5" style="text-align: center">6Cop</td>
                </tr>
                <tr class="primary-gradient">
                  <td style="text-align: center">{{ `${lst_line}1` }}</td>
                  <td style="text-align: center">{{ `${lst_line}2` }}</td>
                  <td style="text-align: center">{{ `${lst_line}3` }}</td>
                  <td style="text-align: center">{{ `${lst_line}4` }}</td>
                  <td style="text-align: center">{{ `${lst_line}5` }}</td>
                  <td style="text-align: center">{{ `${lst_line}6` }}</td>
                  <td style="text-align: center">{{ `${lst_line}7` }}</td>
                  <td style="text-align: center">{{ `${lst_line}8` }}</td>
                  <td style="text-align: center">{{ `${lst_line}9` }}</td>
                </tr>

                <tr v-for="(item, idx) in rows" :key="idx">
                  <td
                    style="text-align: center"
                    v-if="item.idx == getRowspan(item).start"
                    width="150"
                    :rowspan="getRowspan(item).rowspan"
                    :colspan="item.col2 == '' ? 2 : 1"
                  >
                    {{ item.col1 }}
                  </td>
                  <td style="text-align: center" v-if="item.col2 != ''" width="80">
                    {{ item.col2 }}
                  </td>
                  <td style="text-align: center" width="50">{{ item.col3 }}</td>
                  <td :style="'text-align: center; font-size: 12pt;'+(item.col4.stats=='c'?'background-color: #72EB6B':'background-color: white')" width="20">
                    {{ item.col4.val }}
                  </td>
                  <td :style="'text-align: center; font-size: 12pt;'+(item.col5.stats=='c'?'background-color: #72EB6B':'background-color: white')" width="20">
                    {{ item.col5.val }}
                  </td>
                  <td :style="'text-align: center; font-size: 12pt;'+(item.col6.stats=='c'?'background-color: #72EB6B':'background-color: white')" width="20">
                    {{ item.col6.val }}
                  </td>
                  <td :style="'text-align: center; font-size: 12pt;'+(item.col7.stats=='c'?'background-color: #72EB6B':'background-color: white')" width="20">
                    {{ item.col7.val }}
                  </td>
                  <td :style="'text-align: center; font-size: 12pt;'+(item.col8.stats=='c'?'background-color: #72EB6B':'background-color: white')" width="20">
                    {{ item.col8.val }}
                  </td>
                  <td :style="'text-align: center; font-size: 12pt;'+(item.col9.stats=='c'?'background-color: #72EB6B':'background-color: white')" width="20">
                    {{ item.col9.val }}
                  </td>
                  <td :style="'text-align: center; font-size: 12pt;'+(item.col10.stats=='c'?'background-color: #72EB6B':'background-color: white')" width="20">
                    {{ item.col10.val }}
                  </td>
                  <td :style="'text-align: center; font-size: 12pt;'+(item.col11.stats=='c'?'background-color: #72EB6B':'background-color: white')" width="20">
                    {{ item.col11.val }}
                  </td>
                  <td :style="'text-align: center; font-size: 12pt;'+(item.col12.stats=='c'?'background-color: #72EB6B':'background-color: white')" width="20">
                    {{ item.col12.val }}
                  </td>
                </tr>             
              </tbody>
            </table>
          </div>
        </v-col> -->
      </v-row>
    </v-card>
  </v-container>
</template>

<!-- ================================================================= END DESIGN LAYOUT & BEGIN SCRIPT ========================================================================= -->

<script>
export default {
  /*############### DEFAULT #######################*/
  layout: "default",
  middleware: "user",
  /*############### components ####################*/
  components: {},
  /*############### data ##########################*/
  data: () => ({
    lst_line_data: [
      {
        CODE: "#1",
        NAME: "#1",
      },
      {
        CODE: "#2",
        NAME: "#2",
      },
    ],
    lst_line: "#1",
    rows: [],
    datarow: [
      {
        idx: 0,
        col1: "ETR Temp",
        col2: "Zone #1",
        col3: "℃",
        col4: "DSD.RS485.1TIC_2111PV",
        col5: "DSD.RS485.1TIC_2111PV",
        col6: "DSD.RS485.1TIC_2131PV",
        col7: "DSD.RS485.1TIC_2131PV",
        col8: "DSD.RS485.1TIC_2151PV",
        col9: "DSD.RS485.1TIC_2161PV",
        col10: "DSD.RS485.1TIC_2171PV",
        col11: "DSD.RS485.1TIC_2181PV",
        col12: "DSD.RS485.1TIC_2191PV",
        col13: "POP_SCADA_TAG_UPDATE",
      },
      {
        idx: 1,
        col1: "ETR Temp",
        col2: "Zone #2",
        col3: "℃",
        col4: "DSD.RS485.1TIC_2112PV",
        col5: "DSD.RS485.1TIC_2112PV",
        col6: "DSD.RS485.1TIC_2132PV",
        col7: "DSD.RS485.1TIC_2132PV",
        col8: "DSD.RS485.1TIC_2152PV",
        col9: "DSD.RS485.1TIC_2162PV",
        col10: "DSD.RS485.1TIC_2172PV",
        col11: "DSD.RS485.1TIC_2182PV",
        col12: "DSD.RS485.1TIC_2192PV",
        col13: "POP_SCADA_TAG_UPDATE",
      },
      {
        idx: 2,
        col1: "ETR Temp",
        col2: "Zone #3",
        col3: "℃",
        col4: "DSD.RS485.1TIC_2113PV",
        col5: "DSD.RS485.1TIC_2113PV",
        col6: "DSD.RS485.1TIC_2133PV",
        col7: "DSD.RS485.1TIC_2133PV",
        col8: "DSD.RS485.1TIC_2153PV",
        col9: "DSD.RS485.1TIC_2163PV",
        col10: "DSD.RS485.1TIC_2173PV",
        col11: "DSD.RS485.1TIC_2183PV",
        col12: "DSD.RS485.1TIC_2193PV",
        col13: "POP_SCADA_TAG_UPDATE",
      },
      {
        idx: 3,
        col1: "ETR Temp",
        col2: "Zone #4",
        col3: "℃",
        col4: "DSD.RS485.1TIC_2114PV",
        col5: "DSD.RS485.1TIC_2114PV",
        col6: "DSD.RS485.1TIC_2134PV",
        col7: "DSD.RS485.1TIC_2134PV",
        col8: "DSD.RS485.1TIC_2154PV",
        col9: "DSD.RS485.1TIC_2164PV",
        col10: "DSD.RS485.1TIC_2174PV",
        col11: "DSD.RS485.1TIC_2184PV",
        col12: "DSD.RS485.1TIC_2194PV",
        col13: "POP_SCADA_TAG_UPDATE",
      },
      {
        idx: 4,
        col1: "ETR Temp",
        col2: "Zone #5",
        col3: "℃",
        col4: "DSD.RS485.1TIC_2115PV",
        col5: "DSD.RS485.1TIC_2115PV",
        col6: "DSD.RS485.1TIC_2135PV",
        col7: "DSD.RS485.1TIC_2135PV",
        col8: "DSD.RS485.1TIC_2155PV",
        col9: "DSD.RS485.1TIC_2165PV",
        col10: "DSD.RS485.1TIC_2175PV",
        col11: "DSD.RS485.1TIC_2185PV",
        col12: "DSD.RS485.1TIC_2195PV",
        col13: "POP_SCADA_TAG_UPDATE",
      },
      {
        idx: 5,
        col1: "ETR Temp",
        col2: "Zone #6",
        col3: "℃",
        col4: "DSD.RS485.1TIC_2116PV",
        col5: "DSD.RS485.1TIC_2116PV",
        col6: "DSD.RS485.1TIC_2136PV",
        col7: "DSD.RS485.1TIC_2136PV",
        col8: "N/A",
        col9: "N/A",
        col10: "N/A",
        col11: "N/A",
        col12: "N/A",
        col13: "POP_SCADA_TAG_UPDATE",
      },
      {
        idx: 6,
        col1: "ETR Head Pres",
        col2: "",
        col3: "psi",
        col4: "DSD.RS485.1PIC_2110PV",
        col5: "DSD.RS485.1PIC_2110PV",
        col6: "DSD.RS485.1PIC_2130PV",
        col7: "DSD.RS485.1PIC_2130PV",
        col8: "DSD.RS485.1PIC_2150PV",
        col9: "DSD.RS485.1PIC_2160PV",
        col10: "DSD.RS485.1PIC_2170PV",
        col11: "DSD.RS485.1PIC_2180PV",
        col12: "DSD.RS485.1PIC_2190PV",
        col13: "POP_SCADA_TAG_UPDATE",
      },
      {
        idx: 7,
        col1: "ETR Head Temp",
        col2: "",
        col3: "℃",
        col4: "DSD.1.TPT_2110T",
        col5: "DSD.1.TPT_2110T",
        col6: "DSD.1.TPT_2130T",
        col7: "DSD.1.TPT_2130T",
        col8: "DSD.1.TPT_2150T",
        col9: "DSD.1.TPT_2160T",
        col10: "DSD.1.TPT_2170T",
        col11: "DSD.1.TPT_2180T",
        col12: "DSD.1.TPT_2190T",
        col13: "POP_SCADA_TAG_UPDATE",
      },
      {
        idx: 8,
        col1: "Spin Block Temp",
        col2: "",
        col3: "℃",
        col4: "DSD.RS485.1TIC_2211PV",
        col5: "DSD.RS485.1TIC_2221PV",
        col6: "DSD.RS485.1TIC_2231PV",
        col7: "DSD.RS485.1TIC_2241PV",
        col8: "DSD.RS485.1TIC_2251PV",
        col9: "DSD.RS485.1TIC_2261PV",
        col10: "DSD.RS485.1TIC_2271PV",
        col11: "DSD.RS485.1TIC_2281PV",
        col12: "DSD.RS485.1TIC_2291PV",
        col13: "POP_SCADA_TAG_UPDATE",
      },
      {
        idx: 9,
        col1: "G/P Heater Temp",
        col2: "#1",
        col3: "℃",
        col4: "DSD.RS485.1TIC_2212aPV",
        col5: "DSD.RS485.1TIC_2222aPV",
        col6: "DSD.RS485.1TIC_2232aPV",
        col7: "DSD.RS485.1TIC_2242aPV",
        col8: "DSD.RS485.1TIC_2252aPV",
        col9: "DSD.RS485.1TIC_2262aPV",
        col10: "DSD.RS485.1TIC_2272aPV",
        col11: "DSD.RS485.1TIC_2282aPV",
        col12: "DSD.RS485.1TIC_2292aPV",
        col13: "POP_SCADA_TAG_UPDATE",
      },
      {
        idx: 10,
        col1: "G/P Heater Temp",
        col2: "#2",
        col3: "℃",
        col4: "DSD.RS485.1TIC_2212bPV",
        col5: "DSD.RS485.1TIC_2222bPV",
        col6: "DSD.RS485.1TIC_2232bPV",
        col7: "DSD.RS485.1TIC_2242bPV",
        col8: "DSD.RS485.1TIC_2252bPV",
        col9: "DSD.RS485.1TIC_2262bPV",
        col10: "DSD.RS485.1TIC_2272bPV",
        col11: "DSD.RS485.1TIC_2282bPV",
        col12: "DSD.RS485.1TIC_2292bPV",
        col13: "POP_SCADA_TAG_UPDATE",
      },
      {
        idx: 11,
        col1: "G/P Heater Temp",
        col2: "#3",
        col3: "℃",
        col4: "N/A",
        col5: "N/A",
        col6: "N/A",
        col7: "N/A",
        col8: "DSD.RS485.1TIC_2252cPV",
        col9: "DSD.RS485.1TIC_2262cPV",
        col10: "DSD.RS485.1TIC_2272cPV",
        col11: "DSD.RS485.1TIC_2282cPV",
        col12: "DSD.RS485.1TIC_2292cPV",
        col13: "POP_SCADA_TAG_UPDATE",
      },
      {
        idx: 12,
        col1: "G/P-In Pres",
        col2: "",
        col3: "psi",
        col4: "DSD.1.TPT_2210P",
        col5: "DSD.1.TPT_2220P",
        col6: "DSD.1.TPT_2230P",
        col7: "DSD.1.TPT_2240P",
        col8: "DSD.1.TPT_2250P",
        col9: "DSD.1.TPT_2260P",
        col10: "DSD.1.TPT_2270P",
        col11: "DSD.1.TPT_2280P",
        col12: "DSD.1.TPT_2290P",
        col13: "POP_SCADA_TAG_UPDATE",
      },
      {
        idx: 13,
        col1: "G/P-In Temp",
        col2: "",
        col3: "℃",
        col4: "DSD.1.TPT_2210T",
        col5: "DSD.1.TPT_2220T",
        col6: "DSD.1.TPT_2230T",
        col7: "DSD.1.TPT_2240T",
        col8: "DSD.1.TPT_2250T",
        col9: "DSD.1.TPT_2260T",
        col10: "DSD.1.TPT_2270T",
        col11: "DSD.1.TPT_2280T",
        col12: "DSD.1.TPT_2290T",
        col13: "POP_SCADA_TAG_UPDATE",
      },
      {
        idx: 14,
        col1: "G/P-Out Pres",
        col2: "",
        col3: "psi",
        col4: "DSD.1.TPT_2211P",
        col5: "DSD.1.TPT_2221P",
        col6: "DSD.1.TPT_2231P",
        col7: "DSD.1.TPT_2241P",
        col8: "DSD.1.TPT_2251P",
        col9: "DSD.1.TPT_2261P",
        col10: "DSD.1.TPT_2271P",
        col11: "DSD.1.TPT_2281P",
        col12: "DSD.1.TPT_2291P",
        col13: "POP_SCADA_TAG_UPDATE",
      },
      {
        idx: 15,
        col1: "G/P-Out Temp",
        col2: "",
        col3: "℃",
        col4: "DSD.1.TPT_2211T",
        col5: "DSD.1.TPT_2221T",
        col6: "DSD.1.TPT_2231T",
        col7: "DSD.1.TPT_2241T",
        col8: "DSD.1.TPT_2251T",
        col9: "DSD.1.TPT_2261T",
        col10: "DSD.1.TPT_2271T",
        col11: "DSD.1.TPT_2281T",
        col12: "DSD.1.TPT_2291T",
        col13: "POP_SCADA_TAG_UPDATE",
      },
      {
        idx: 16,
        col1: "Hood Temp",
        col2: "#1",
        col3: "℃",
        col4: "DSD.RS485.1TIC_2311PV",
        col5: "DSD.RS485.1TIC_2321PV",
        col6: "DSD.RS485.1TIC_2331PV",
        col7: "DSD.RS485.1TIC_2341PV",
        col8: "DSD.RS485.1TIC_2351PV",
        col9: "DSD.RS485.1TIC_2361PV",
        col10: "DSD.RS485.1TIC_2371PV",
        col11: "DSD.RS485.1TIC_2381PV",
        col12: "DSD.RS485.1TIC_2391PV",
        col13: "POP_SCADA_TAG_UPDATE",
      },
      {
        idx: 17,
        col1: "Hood Temp",
        col2: "#2",
        col3: "℃",
        col4: "DSD.RS485.1TIC_2312PV",
        col5: "DSD.RS485.1TIC_2322PV",
        col6: "DSD.RS485.1TIC_2332PV",
        col7: "DSD.RS485.1TIC_2342PV",
        col8: "DSD.RS485.1TIC_2352PV",
        col9: "DSD.RS485.1TIC_2362PV",
        col10: "DSD.RS485.1TIC_2372PV",
        col11: "DSD.RS485.1TIC_2382PV",
        col12: "DSD.RS485.1TIC_2392PV",
        col13: "POP_SCADA_TAG_UPDATE",
      },
      {
        idx: 18,
        col1: "Hood Temp",
        col2: "#3",
        col3: "℃",
        col4: "DSD.RS485.1TIC_2313PV",
        col5: "DSD.RS485.1TIC_2323PV",
        col6: "DSD.RS485.1TIC_2333PV",
        col7: "DSD.RS485.1TIC_2343PV",
        col8: "DSD.RS485.1TIC_2353PV",
        col9: "DSD.RS485.1TIC_2363PV",
        col10: "DSD.RS485.1TIC_2373PV",
        col11: "DSD.RS485.1TIC_2383PV",
        col12: "DSD.RS485.1TIC_2393PV",
        col13: "POP_SCADA_TAG_UPDATE",
      },
      {
        idx: 19,
        col1: "Hood Temp",
        col2: "#4",
        col3: "℃",
        col4: "DSD.RS485.1TIC_2314PV",
        col5: "DSD.RS485.1TIC_2324PV",
        col6: "DSD.RS485.1TIC_2334PV",
        col7: "DSD.RS485.1TIC_2344PV",
        col8: "DSD.RS485.1TIC_2354PV",
        col9: "DSD.RS485.1TIC_2364PV",
        col10: "DSD.RS485.1TIC_2374PV",
        col11: "DSD.RS485.1TIC_2384PV",
        col12: "DSD.RS485.1TIC_2394PV",
        col13: "POP_SCADA_TAG_UPDATE",
      },
      {
        idx: 20,
        col1: "Hood Temp",
        col2: "#5",
        col3: "℃",
        col4: "N/A",
        col5: "N/A",
        col6: "N/A",
        col7: "N/A",
        col8: "DSD.RS485.1TIC_2355PV",
        col9: "DSD.RS485.1TIC_2365PV",
        col10: "DSD.RS485.1TIC_2375PV",
        col11: "DSD.RS485.1TIC_2385PV",
        col12: "DSD.RS485.1TIC_2395PV",
        col13: "POP_SCADA_TAG_UPDATE",
      },
      {
        idx: 21,
        col1: "Hood Temp",
        col2: "#6",
        col3: "℃",
        col4: "N/A",
        col5: "N/A",
        col6: "N/A",
        col7: "N/A",
        col8: "DSD.RS485.1TIC_2356PV",
        col9: "DSD.RS485.1TIC_2366PV",
        col10: "DSD.RS485.1TIC_2376PV",
        col11: "DSD.RS485.1TIC_2386PV",
        col12: "DSD.RS485.1TIC_2396PV",
        col13: "POP_SCADA_TAG_UPDATE",
      },
      {
        idx: 22,
        col1: "Quench Air Press",
        col2: "",
        col3: "mmH2O",
        col4: "DSD.RS485.PIC_2310PV",
        col5: "DSD.RS485.PIC_2310PV",
        col6: "DSD.RS485.PIC_2310PV",
        col7: "DSD.RS485.PIC_2310PV",
        col8: "DSD.RS485.PIC_2310PV",
        col9: "DSD.RS485.PIC_2310PV",
        col10: "DSD.RS485.PIC_2310PV",
        col11: "DSD.RS485.PIC_2310PV",
        col12: "DSD.RS485.PIC_2310PV",
        col13: "POP_SCADA_TAG_UPDATE",
      },
      {
        idx: 23,
        col1: "Quench Air Temp",
        col2: "",
        col3: "℃",
        col4: "DSD.1.TE_2310T",
        col5: "DSD.1.TE_2310T",
        col6: "DSD.1.TE_2310T",
        col7: "DSD.1.TE_2310T",
        col8: "DSD.1.TE_2310T",
        col9: "DSD.1.TE_2310T",
        col10: "DSD.1.TE_2310T",
        col11: "DSD.1.TE_2310T",
        col12: "DSD.1.TE_2310T",
        col13: "POP_SCADA_TAG_UPDATE",
      },
      {
        idx: 24,
        col1: "Quench Air Level",
        col2: "#1",
        col3: "mmH2O",
        col4: "DSD.1.DPT_2311P",
        col5: "DSD.1.DPT_2321P",
        col6: "DSD.1.DPT_2331P",
        col7: "DSD.1.DPT_2341P",
        col8: "DSD.1.DPT_2351P",
        col9: "DSD.1.DPT_2361P",
        col10: "DSD.1.DPT_2371P",
        col11: "DSD.1.DPT_2381P",
        col12: "DSD.1.DPT_2391P",
        col13: "POP_SCADA_TAG_UPDATE",
      },
      {
        idx: 25,
        col1: "Quench Air Level",
        col2: "#2",
        col3: "mmH2O",
        col4: "DSD.1.DPT_2312P",
        col5: "DSD.1.DPT_2322P",
        col6: "DSD.1.DPT_2332P",
        col7: "DSD.1.DPT_2342P",
        col8: "DSD.1.DPT_2352P",
        col9: "DSD.1.DPT_2362P",
        col10: "DSD.1.DPT_2372P",
        col11: "DSD.1.DPT_2382P",
        col12: "DSD.1.DPT_2392P",
        col13: "POP_SCADA_TAG_UPDATE",
      },
      {
        idx: 26,
        col1: "Quench Air Level",
        col2: "#3",
        col3: "mmH2O",
        col4: "DSD.1.DPT_2313P",
        col5: "DSD.1.DPT_2323P",
        col6: "DSD.1.DPT_2333P",
        col7: "DSD.1.DPT_2343P",
        col8: "DSD.1.DPT_2353P",
        col9: "DSD.1.DPT_2363P",
        col10: "DSD.1.DPT_2373P",
        col11: "DSD.1.DPT_2383P",
        col12: "DSD.1.DPT_2393P",
        col13: "POP_SCADA_TAG_UPDATE",
      },
      {
        idx: 27,
        col1: "Quench Air Level",
        col2: "#4",
        col3: "mmH2O",
        col4: "DSD.1.DPT_2314P",
        col5: "DSD.1.DPT_2324P",
        col6: "DSD.1.DPT_2334P",
        col7: "DSD.1.DPT_2344P",
        col8: "DSD.1.DPT_2354P",
        col9: "DSD.1.DPT_2364P",
        col10: "DSD.1.DPT_2374P",
        col11: "DSD.1.DPT_2384P",
        col12: "DSD.1.DPT_2394P",
        col13: "POP_SCADA_TAG_UPDATE",
      },
      {
        idx: 28,
        col1: "Quench Air Level",
        col2: "#5",
        col3: "mmH2O",
        col4: "N/A",
        col5: "N/A",
        col6: "N/A",
        col7: "N/A",
        col8: "DSD.1.DPT_2355P",
        col9: "DSD.1.DPT_2365P",
        col10: "DSD.1.DPT_2375P",
        col11: "DSD.1.DPT_2385P",
        col12: "DSD.1.DPT_2395P",
        col13: "POP_SCADA_TAG_UPDATE",
      },
      {
        idx: 29,
        col1: "Quench Air Level",
        col2: "#6",
        col3: "mmH2O",
        col4: "N/A",
        col5: "N/A",
        col6: "N/A",
        col7: "N/A",
        col8: "DSD.1.DPT_2356P",
        col9: "DSD.1.DPT_2366P",
        col10: "DSD.1.DPT_2376P",
        col11: "DSD.1.DPT_2386P",
        col12: "DSD.1.DPT_2396P",
        col13: "POP_SCADA_TAG_UPDATE",
      },
      {
        idx: 36,
        col1: "G/R Speed",
        col2: "TGR",
        col3: "mpm",
        col4: "r1_speed",
        col5: "r1_speed",
        col6: "r1_speed",
        col7: "r1_speed",
        col8: "r1_speed",
        col9: "r1_speed",
        col10: "r1_speed",
        col11: "r1_speed",
        col12: "r1_speed",
        col13: "POP_SMU_EVENT_ROLL",
      },
      {
        idx: 37,
        col1: "G/R Speed",
        col2: "GR1",
        col3: "mpm",
        col4: "r3_speed",
        col5: "r3_speed",
        col6: "r3_speed",
        col7: "r3_speed",
        col8: "r3_speed",
        col9: "r3_speed",
        col10: "r3_speed",
        col11: "r3_speed",
        col12: "r3_speed",
        col13: "POP_SMU_EVENT_ROLL",
      },
      {
        idx: 38,
        col1: "G/R Speed",
        col2: "GR2",
        col3: "mpm",
        col4: "r5_speed",
        col5: "r5_speed",
        col6: "r5_speed",
        col7: "r5_speed",
        col8: "r5_speed",
        col9: "r5_speed",
        col10: "r5_speed",
        col11: "r5_speed",
        col12: "r5_speed",
        col13: "POP_SMU_EVENT_ROLL",
      },
      {
        idx: 39,
        col1: "G/R Speed",
        col2: "GR3",
        col3: "mpm",
        col4: "r7_speed",
        col5: "r7_speed",
        col6: "r7_speed",
        col7: "r7_speed",
        col8: "r7_speed",
        col9: "r7_speed",
        col10: "r7_speed",
        col11: "r7_speed",
        col12: "r7_speed",
        col13: "POP_SMU_EVENT_ROLL",
      },
      {
        idx: 40,
        col1: "G/R Speed",
        col2: "GR4",
        col3: "mpm",
        col4: "r9_speed",
        col5: "r9_speed",
        col6: "r9_speed",
        col7: "r9_speed",
        col8: "r9_speed",
        col9: "r9_speed",
        col10: "r9_speed",
        col11: "r9_speed",
        col12: "r9_speed",
        col13: "POP_SMU_EVENT_ROLL",
      },
      {
        idx: 41,
        col1: "G/R Speed",
        col2: "GR5",
        col3: "mpm",
        col4: "r11_speed",
        col5: "r11_speed",
        col6: "r11_speed",
        col7: "r11_speed",
        col8: "r11_speed",
        col9: "r11_speed",
        col10: "r11_speed",
        col11: "r11_speed",
        col12: "r11_speed",
        col13: "POP_SMU_EVENT_ROLL",
      },
      {
        idx: 42,
        col1: "Winder Speed",
        col2: "W/D",
        col3: "mpm",
        col4: "windingspeed",
        col5: "windingspeed",
        col6: "windingspeed",
        col7: "windingspeed",
        col8: "windingspeed",
        col9: "windingspeed",
        col10: "windingspeed",
        col11: "windingspeed",
        col12: "windingspeed",
        col13: "POP_SMU_YBMSPARAM",
      },
      {
        idx: 43,
        col1: "G/R Temp",
        col2: "GR1",
        col3: "℃",
        col4: "ht2_temp",
        col5: "ht2_temp",
        col6: "ht2_temp",
        col7: "ht2_temp",
        col8: "ht2_temp",
        col9: "ht2_temp",
        col10: "ht2_temp",
        col11: "ht2_temp",
        col12: "ht2_temp",
        col13: "POP_SMU_EVENT_HEATER",
      },
      {
        idx: 44,
        col1: "G/R Temp",
        col2: "GR2",
        col3: "℃",
        col4: "ht4_temp",
        col5: "ht4_temp",
        col6: "ht4_temp",
        col7: "ht4_temp",
        col8: "ht4_temp",
        col9: "ht4_temp",
        col10: "ht4_temp",
        col11: "ht4_temp",
        col12: "ht4_temp",
        col13: "POP_SMU_EVENT_HEATER",
      },
      {
        idx: 45,
        col1: "G/R Temp",
        col2: "GR3",
        col3: "℃",
        col4: "ht6_temp",
        col5: "ht6_temp",
        col6: "ht6_temp",
        col7: "ht6_temp",
        col8: "ht6_temp",
        col9: "ht6_temp",
        col10: "ht6_temp",
        col11: "ht6_temp",
        col12: "ht6_temp",
        col13: "POP_SMU_EVENT_HEATER",
      },
      {
        idx: 46,
        col1: "G/R Temp",
        col2: "GR4",
        col3: "℃",
        col4: "ht8_temp",
        col5: "ht8_temp",
        col6: "ht8_temp",
        col7: "ht8_temp",
        col8: "ht8_temp",
        col9: "ht8_temp",
        col10: "ht8_temp",
        col11: "ht8_temp",
        col12: "ht8_temp",
        col13: "POP_SMU_EVENT_HEATER",
      },
      {
        idx: 47,
        col1: "G/R Temp",
        col2: "GR5",
        col3: "℃",
        col4: "ht10_temp",
        col5: "ht10_temp",
        col6: "ht10_temp",
        col7: "ht10_temp",
        col8: "ht10_temp",
        col9: "ht10_temp",
        col10: "ht10_temp",
        col11: "ht10_temp",
        col12: "ht10_temp",
        col13: "POP_SMU_EVENT_HEATER",
      },
      {
        idx: 48,
        col1: "Through put",
        col2: "",
        col3: "g/min",
        col4: "THROUGHPUT",
        col5: "THROUGHPUT",
        col6: "THROUGHPUT",
        col7: "THROUGHPUT",
        col8: "THROUGHPUT",
        col9: "THROUGHPUT",
        col10: "THROUGHPUT",
        col11: "THROUGHPUT",
        col12: "THROUGHPUT",
        col13: "POP_SMU_GPINFO",
      },
    ],
    datarow2: [
      {
        idx: 0,
        col1: "ETR Temp",
        col2: "Zone #1",
        col3: "℃",
        col4: "DSD.RS485.2.TIC_2111PV",
        col5: "DSD.RS485.2.TIC_2111PV",
        col6: "DSD.RS485.2.TIC_2131PV",
        col7: "DSD.RS485.2.TIC_2131PV",
        col8: "DSD.RS485.2.TIC_2151PV",
        col9: "DSD.RS485.2.TIC_2161PV",
        col10: "DSD.RS485.2.TIC_2171PV",
        col11: "DSD.RS485.2.TIC_2181PV",
        col12: "DSD.RS485.2.TIC_2191PV",
        col13: "POP_SCADA_TAG_UPDATE",
      },
      {
        idx: 1,
        col1: "ETR Temp",
        col2: "Zone #2",
        col3: "℃",
        col4: "DSD.RS485.2.TIC_2112PV",
        col5: "DSD.RS485.2.TIC_2112PV",
        col6: "DSD.RS485.2.TIC_2132PV",
        col7: "DSD.RS485.2.TIC_2132PV",
        col8: "DSD.RS485.2.TIC_2152PV",
        col9: "DSD.RS485.2.TIC_2162PV",
        col10: "DSD.RS485.2.TIC_2172PV",
        col11: "DSD.RS485.2.TIC_2182PV",
        col12: "DSD.RS485.2.TIC_2192PV",
        col13: "POP_SCADA_TAG_UPDATE",
      },
      {
        idx: 2,
        col1: "ETR Temp",
        col2: "Zone #3",
        col3: "℃",
        col4: "DSD.RS485.2.TIC_2113PV",
        col5: "DSD.RS485.2.TIC_2113PV",
        col6: "DSD.RS485.2.TIC_2133PV",
        col7: "DSD.RS485.2.TIC_2133PV",
        col8: "DSD.RS485.2.TIC_2153PV",
        col9: "DSD.RS485.2.TIC_2163PV",
        col10: "DSD.RS485.2.TIC_2173PV",
        col11: "DSD.RS485.2.TIC_2183PV",
        col12: "DSD.RS485.2.TIC_2193PV",
        col13: "POP_SCADA_TAG_UPDATE",
      },
      {
        idx: 3,
        col1: "ETR Temp",
        col2: "Zone #4",
        col3: "℃",
        col4: "DSD.RS485.2.TIC_2114PV",
        col5: "DSD.RS485.2.TIC_2114PV",
        col6: "DSD.RS485.2.TIC_2134PV",
        col7: "DSD.RS485.2.TIC_2134PV",
        col8: "DSD.RS485.2.TIC_2154PV",
        col9: "DSD.RS485.2.TIC_2164PV",
        col10: "DSD.RS485.2.TIC_2174PV",
        col11: "DSD.RS485.2.TIC_2184PV",
        col12: "DSD.RS485.2.TIC_2194PV",
        col13: "POP_SCADA_TAG_UPDATE",
      },
      {
        idx: 4,
        col1: "ETR Temp",
        col2: "Zone #5",
        col3: "℃",
        col4: "DSD.RS485.2.TIC_2115PV",
        col5: "DSD.RS485.2.TIC_2115PV",
        col6: "DSD.RS485.2.TIC_2135PV",
        col7: "DSD.RS485.2.TIC_2135PV",
        col8: "DSD.RS485.2.TIC_2155PV",
        col9: "DSD.RS485.2.TIC_2165PV",
        col10: "DSD.RS485.2.TIC_2175PV",
        col11: "DSD.RS485.2.TIC_2185PV",
        col12: "DSD.RS485.2.TIC_2195PV",
        col13: "POP_SCADA_TAG_UPDATE",
      },
      {
        idx: 5,
        col1: "ETR Temp",
        col2: "Zone #6",
        col3: "℃",
        col4: "DSD.RS485.2.TIC_2116PV",
        col5: "DSD.RS485.2.TIC_2116PV",
        col6: "DSD.RS485.2.TIC_2136PV",
        col7: "DSD.RS485.2.TIC_2136PV",
        col8: "N/A",
        col9: "N/A",
        col10: "N/A",
        col11: "N/A",
        col12: "N/A",
        col13: "POP_SCADA_TAG_UPDATE",
      },
      {
        idx: 6,
        col1: "ETR Head Pres",
        col2: "",
        col3: "psi",
        col4: "DSD.RS485.2.PIC_2110PV",
        col5: "DSD.RS485.2.PIC_2110PV",
        col6: "DSD.RS485.2.PIC_2130PV",
        col7: "DSD.RS485.2.PIC_2130PV",
        col8: "DSD.RS485.2.PIC_2150PV",
        col9: "DSD.RS485.2.PIC_2160PV",
        col10: "DSD.RS485.2.PIC_2170PV",
        col11: "DSD.RS485.2.PIC_2180PV",
        col12: "DSD.RS485.2.PIC_2190PV",
        col13: "POP_SCADA_TAG_UPDATE",
      },
      {
        idx: 7,
        col1: "ETR Head Temp",
        col2: "",
        col3: "℃",
        col4: "DSD.2.TPT_2110T",
        col5: "DSD.2.TPT_2110T",
        col6: "DSD.2.TPT_2130T",
        col7: "DSD.2.TPT_2130T",
        col8: "DSD.2.TPT_2150T",
        col9: "DSD.2.TPT_2160T",
        col10: "DSD.2.TPT_2170T",
        col11: "DSD.2.TPT_2180T",
        col12: "DSD.2.TPT_2190T",
        col13: "POP_SCADA_TAG_UPDATE",
      },
      {
        idx: 8,
        col1: "Spin Block Temp",
        col2: "",
        col3: "℃",
        col4: "DSD.RS485.2.TIC_2211PV",
        col5: "DSD.RS485.2.TIC_2221PV",
        col6: "DSD.RS485.2.TIC_2231PV",
        col7: "DSD.RS485.2.TIC_2241PV",
        col8: "DSD.RS485.2.TIC_2251PV",
        col9: "DSD.RS485.2.TIC_2261PV",
        col10: "DSD.RS485.2.TIC_2271PV",
        col11: "DSD.RS485.2.TIC_2281PV",
        col12: "DSD.RS485.2.TIC_2291PV",
        col13: "POP_SCADA_TAG_UPDATE",
      },
      {
        idx: 9,
        col1: "G/P Heater Temp",
        col2: "#1",
        col3: "℃",
        col4: "DSD.RS485.2.TIC_2212aPV",
        col5: "DSD.RS485.2.TIC_2222aPV",
        col6: "DSD.RS485.2.TIC_2232aPV",
        col7: "DSD.RS485.2.TIC_2242aPV",
        col8: "DSD.RS485.2.TIC_2252aPV",
        col9: "DSD.RS485.2.TIC_2262aPV",
        col10: "DSD.RS485.2.TIC_2272aPV",
        col11: "DSD.RS485.2.TIC_2282aPV",
        col12: "DSD.RS485.2.TIC_2292aPV",
        col13: "POP_SCADA_TAG_UPDATE",
      },
      {
        idx: 10,
        col1: "G/P Heater Temp",
        col2: "#2",
        col3: "℃",
        col4: "DSD.RS485.2.TIC_2212bPV",
        col5: "DSD.RS485.2.TIC_2222bPV",
        col6: "DSD.RS485.2.TIC_2232bPV",
        col7: "DSD.RS485.2.TIC_2242bPV",
        col8: "DSD.RS485.2.TIC_2252bPV",
        col9: "DSD.RS485.2.TIC_2262bPV",
        col10: "DSD.RS485.2.TIC_2272bPV",
        col11: "DSD.RS485.2.TIC_2282bPV",
        col12: "DSD.RS485.2.TIC_2292bPV",
        col13: "POP_SCADA_TAG_UPDATE",
      },
      {
        idx: 11,
        col1: "G/P Heater Temp",
        col2: "#3",
        col3: "℃",
        col4: "N/A",
        col5: "N/A",
        col6: "N/A",
        col7: "N/A",
        col8: "DSD.RS485.2.TIC_2252cPV",
        col9: "DSD.RS485.2.TIC_2262cPV",
        col10: "DSD.RS485.2.TIC_2272cPV",
        col11: "DSD.RS485.2.TIC_2282cPV",
        col12: "DSD.RS485.2.TIC_2292cPV",
        col13: "POP_SCADA_TAG_UPDATE",
      },
      {
        idx: 12,
        col1: "G/P-In Pres",
        col2: "",
        col3: "psi",
        col4: "DSD.2.TPT_2210P",
        col5: "DSD.2.TPT_2220P",
        col6: "DSD.2.TPT_2230P",
        col7: "DSD.2.TPT_2240P",
        col8: "DSD.2.TPT_2250P",
        col9: "DSD.2.TPT_2260P",
        col10: "DSD.2.TPT_2270P",
        col11: "DSD.2.TPT_2280P",
        col12: "DSD.2.TPT_2290P",
        col13: "POP_SCADA_TAG_UPDATE",
      },
      {
        idx: 13,
        col1: "G/P-In Temp",
        col2: "",
        col3: "℃",
        col4: "DSD.2.TPT_2210T",
        col5: "DSD.2.TPT_2220T",
        col6: "DSD.2.TPT_2230T",
        col7: "DSD.2.TPT_2240T",
        col8: "DSD.2.TPT_2250T",
        col9: "DSD.2.TPT_2260T",
        col10: "DSD.2.TPT_2270T",
        col11: "DSD.2.TPT_2280T",
        col12: "DSD.2.TPT_2290T",
        col13: "POP_SCADA_TAG_UPDATE",
      },
      {
        idx: 14,
        col1: "G/P-Out Pres",
        col2: "",
        col3: "psi",
        col4: "DSD.2.TPT_2211P",
        col5: "DSD.2.TPT_2221P",
        col6: "DSD.2.TPT_2231P",
        col7: "DSD.2.TPT_2241P",
        col8: "DSD.2.TPT_2251P",
        col9: "DSD.2.TPT_2261P",
        col10: "DSD.2.TPT_2271P",
        col11: "DSD.2.TPT_2281P",
        col12: "DSD.2.TPT_2291P",
        col13: "POP_SCADA_TAG_UPDATE",
      },
      {
        idx: 15,
        col1: "G/P-Out Temp",
        col2: "",
        col3: "℃",
        col4: "DSD.2.TPT_2211T",
        col5: "DSD.2.TPT_2221T",
        col6: "DSD.2.TPT_2231T",
        col7: "DSD.2.TPT_2241T",
        col8: "DSD.2.TPT_2251T",
        col9: "DSD.2.TPT_2261T",
        col10: "DSD.2.TPT_2271T",
        col11: "DSD.2.TPT_2281T",
        col12: "DSD.2.TPT_2291T",
        col13: "POP_SCADA_TAG_UPDATE",
      },
      {
        idx: 16,
        col1: "Hood Temp",
        col2: "#1",
        col3: "℃",
        col4: "DSD.RS485.2.TIC_2311PV",
        col5: "DSD.RS485.2.TIC_2321PV",
        col6: "DSD.RS485.2.TIC_2331PV",
        col7: "DSD.RS485.2.TIC_2341PV",
        col8: "DSD.RS485.2.TIC_2351PV",
        col9: "DSD.RS485.2.TIC_2361PV",
        col10: "DSD.RS485.2.TIC_2371PV",
        col11: "DSD.RS485.2.TIC_2381PV",
        col12: "DSD.RS485.2.TIC_2391PV",
        col13: "POP_SCADA_TAG_UPDATE",
      },
      {
        idx: 17,
        col1: "Hood Temp",
        col2: "#2",
        col3: "℃",
        col4: "DSD.RS485.2.TIC_2312PV",
        col5: "DSD.RS485.2.TIC_2322PV",
        col6: "DSD.RS485.2.TIC_2332PV",
        col7: "DSD.RS485.2.TIC_2342PV",
        col8: "DSD.RS485.2.TIC_2352PV",
        col9: "DSD.RS485.2.TIC_2362PV",
        col10: "DSD.RS485.2.TIC_2372PV",
        col11: "DSD.RS485.2.TIC_2382PV",
        col12: "DSD.RS485.2.TIC_2392PV",
        col13: "POP_SCADA_TAG_UPDATE",
      },
      {
        idx: 18,
        col1: "Hood Temp",
        col2: "#3",
        col3: "℃",
        col4: "DSD.RS485.2.TIC_2313PV",
        col5: "DSD.RS485.2.TIC_2323PV",
        col6: "DSD.RS485.2.TIC_2333PV",
        col7: "DSD.RS485.2.TIC_2343PV",
        col8: "DSD.RS485.2.TIC_2353PV",
        col9: "DSD.RS485.2.TIC_2363PV",
        col10: "DSD.RS485.2.TIC_2373PV",
        col11: "DSD.RS485.2.TIC_2383PV",
        col12: "DSD.RS485.2.TIC_2393PV",
        col13: "POP_SCADA_TAG_UPDATE",
      },
      {
        idx: 19,
        col1: "Hood Temp",
        col2: "#4",
        col3: "℃",
        col4: "DSD.RS485.2.TIC_2314PV",
        col5: "DSD.RS485.2.TIC_2324PV",
        col6: "DSD.RS485.2.TIC_2334PV",
        col7: "DSD.RS485.2.TIC_2344PV",
        col8: "DSD.RS485.2.TIC_2354PV",
        col9: "DSD.RS485.2.TIC_2364PV",
        col10: "DSD.RS485.2.TIC_2374PV",
        col11: "DSD.RS485.2.TIC_2384PV",
        col12: "DSD.RS485.2.TIC_2394PV",
        col13: "POP_SCADA_TAG_UPDATE",
      },
      {
        idx: 20,
        col1: "Hood Temp",
        col2: "#5",
        col3: "℃",
        col4: "N/A",
        col5: "N/A",
        col6: "N/A",
        col7: "N/A",
        col8: "DSD.RS485.2.TIC_2355PV",
        col9: "DSD.RS485.2.TIC_2365PV",
        col10: "DSD.RS485.2.TIC_2375PV",
        col11: "DSD.RS485.2.TIC_2385PV",
        col12: "DSD.RS485.2.TIC_2395PV",
        col13: "POP_SCADA_TAG_UPDATE",
      },
      {
        idx: 21,
        col1: "Hood Temp",
        col2: "#6",
        col3: "℃",
        col4: "N/A",
        col5: "N/A",
        col6: "N/A",
        col7: "N/A",
        col8: "DSD.RS485.2.TIC_2356PV",
        col9: "DSD.RS485.2.TIC_2366PV",
        col10: "DSD.RS485.2.TIC_2376PV",
        col11: "DSD.RS485.2.TIC_2386PV",
        col12: "DSD.RS485.2.TIC_2396PV",
        col13: "POP_SCADA_TAG_UPDATE",
      },
      {
        idx: 22,
        col1: "Quench Air Press",
        col2: "",
        col3: "mmH2O",
        col4: "DSD.RS485.2.PIC_2310PV",
        col5: "DSD.RS485.2.PIC_2310PV",
        col6: "DSD.RS485.2.PIC_2310PV",
        col7: "DSD.RS485.2.PIC_2310PV",
        col8: "DSD.RS485.2.PIC_2310PV",
        col9: "DSD.RS485.2.PIC_2310PV",
        col10: "DSD.RS485.2.PIC_2310PV",
        col11: "DSD.RS485.2.PIC_2310PV",
        col12: "DSD.RS485.2.PIC_2310PV",
        col13: "POP_SCADA_TAG_UPDATE",
      },
      {
        idx: 23,
        col1: "Quench Air Temp",
        col2: "",
        col3: "℃",
        col4: "DSD.2.TE_2310T",
        col5: "DSD.2.TE_2310T",
        col6: "DSD.2.TE_2310T",
        col7: "DSD.2.TE_2310T",
        col8: "DSD.2.TE_2310T",
        col9: "DSD.2.TE_2310T",
        col10: "DSD.2.TE_2310T",
        col11: "DSD.2.TE_2310T",
        col12: "DSD.2.TE_2310T",
        col13: "POP_SCADA_TAG_UPDATE",
      },
      {
        idx: 24,
        col1: "Quench Air Level",
        col2: "#1",
        col3: "mmH2O",
        col4: "DSD.2.DPT_2311P",
        col5: "DSD.2.DPT_2321P",
        col6: "DSD.2.DPT_2331P",
        col7: "DSD.2.DPT_2341P",
        col8: "DSD.2.DPT_2351P",
        col9: "DSD.2.DPT_2361P",
        col10: "DSD.2.DPT_2371P",
        col11: "DSD.2.DPT_2381P",
        col12: "DSD.2.DPT_2391P",
        col13: "POP_SCADA_TAG_UPDATE",
      },
      {
        idx: 25,
        col1: "Quench Air Level",
        col2: "#2",
        col3: "mmH2O",
        col4: "DSD.2.DPT_2312P",
        col5: "DSD.2.DPT_2322P",
        col6: "DSD.2.DPT_2332P",
        col7: "DSD.2.DPT_2342P",
        col8: "DSD.2.DPT_2352P",
        col9: "DSD.2.DPT_2362P",
        col10: "DSD.2.DPT_2372P",
        col11: "DSD.2.DPT_2382P",
        col12: "DSD.2.DPT_2392P",
        col13: "POP_SCADA_TAG_UPDATE",
      },
      {
        idx: 26,
        col1: "Quench Air Level",
        col2: "#3",
        col3: "mmH2O",
        col4: "DSD.2.DPT_2313P",
        col5: "DSD.2.DPT_2323P",
        col6: "DSD.2.DPT_2333P",
        col7: "DSD.2.DPT_2343P",
        col8: "DSD.2.DPT_2353P",
        col9: "DSD.2.DPT_2363P",
        col10: "DSD.2.DPT_2373P",
        col11: "DSD.2.DPT_2383P",
        col12: "DSD.2.DPT_2393P",
        col13: "POP_SCADA_TAG_UPDATE",
      },
      {
        idx: 27,
        col1: "Quench Air Level",
        col2: "#4",
        col3: "mmH2O",
        col4: "DSD.2.DPT_2314P",
        col5: "DSD.2.DPT_2324P",
        col6: "DSD.2.DPT_2334P",
        col7: "DSD.2.DPT_2344P",
        col8: "DSD.2.DPT_2354P",
        col9: "DSD.2.DPT_2364P",
        col10: "DSD.2.DPT_2374P",
        col11: "DSD.2.DPT_2384P",
        col12: "DSD.2.DPT_2394P",
        col13: "POP_SCADA_TAG_UPDATE",
      },
      {
        idx: 28,
        col1: "Quench Air Level",
        col2: "#5",
        col3: "mmH2O",
        col4: "N/A",
        col5: "N/A",
        col6: "N/A",
        col7: "N/A",
        col8: "DSD.2.DPT_2355P",
        col9: "DSD.2.DPT_2365P",
        col10: "DSD.2.DPT_2375P",
        col11: "DSD.2.DPT_2385P",
        col12: "DSD.2.DPT_2395P",
        col13: "POP_SCADA_TAG_UPDATE",
      },
      {
        idx: 29,
        col1: "Quench Air Level",
        col2: "#6",
        col3: "mmH2O",
        col4: "N/A",
        col5: "N/A",
        col6: "N/A",
        col7: "N/A",
        col8: "DSD.2.DPT_2356P",
        col9: "DSD.2.DPT_2366P",
        col10: "DSD.2.DPT_2376P",
        col11: "DSD.2.DPT_2386P",
        col12: "DSD.2.DPT_2396P",
        col13: "POP_SCADA_TAG_UPDATE",
      },
      {
        idx: 36,
        col1: "G/R Speed",
        col2: "TGR",
        col3: "mpm",
        col4: "r1_speed",
        col5: "r1_speed",
        col6: "r1_speed",
        col7: "r1_speed",
        col8: "r1_speed",
        col9: "r1_speed",
        col10: "r1_speed",
        col11: "r1_speed",
        col12: "r1_speed",
        col13: "POP_SMU_EVENT_ROLL",
      },
      {
        idx: 37,
        col1: "G/R Speed",
        col2: "GR1",
        col3: "mpm",
        col4: "r3_speed",
        col5: "r3_speed",
        col6: "r3_speed",
        col7: "r3_speed",
        col8: "r3_speed",
        col9: "r3_speed",
        col10: "r3_speed",
        col11: "r3_speed",
        col12: "r3_speed",
        col13: "POP_SMU_EVENT_ROLL",
      },
      {
        idx: 38,
        col1: "G/R Speed",
        col2: "GR2",
        col3: "mpm",
        col4: "r5_speed",
        col5: "r5_speed",
        col6: "r5_speed",
        col7: "r5_speed",
        col8: "r5_speed",
        col9: "r5_speed",
        col10: "r5_speed",
        col11: "r5_speed",
        col12: "r5_speed",
        col13: "POP_SMU_EVENT_ROLL",
      },
      {
        idx: 39,
        col1: "G/R Speed",
        col2: "GR3",
        col3: "mpm",
        col4: "r7_speed",
        col5: "r7_speed",
        col6: "r7_speed",
        col7: "r7_speed",
        col8: "r7_speed",
        col9: "r7_speed",
        col10: "r7_speed",
        col11: "r7_speed",
        col12: "r7_speed",
        col13: "POP_SMU_EVENT_ROLL",
      },
      {
        idx: 40,
        col1: "G/R Speed",
        col2: "GR4",
        col3: "mpm",
        col4: "r9_speed",
        col5: "r9_speed",
        col6: "r9_speed",
        col7: "r9_speed",
        col8: "r9_speed",
        col9: "r9_speed",
        col10: "r9_speed",
        col11: "r9_speed",
        col12: "r9_speed",
        col13: "POP_SMU_EVENT_ROLL",
      },
      {
        idx: 41,
        col1: "G/R Speed",
        col2: "GR5",
        col3: "mpm",
        col4: "r11_speed",
        col5: "r11_speed",
        col6: "r11_speed",
        col7: "r11_speed",
        col8: "r11_speed",
        col9: "r11_speed",
        col10: "r11_speed",
        col11: "r11_speed",
        col12: "r11_speed",
        col13: "POP_SMU_EVENT_ROLL",
      },
      {
        idx: 42,
        col1: "Winder Speed",
        col2: "W/D",
        col3: "mpm",
        col4: "windingspeed",
        col5: "windingspeed",
        col6: "windingspeed",
        col7: "windingspeed",
        col8: "windingspeed",
        col9: "windingspeed",
        col10: "windingspeed",
        col11: "windingspeed",
        col12: "windingspeed",
        col13: "POP_SMU_YBMSPARAM",
      },
      {
        idx: 43,
        col1: "G/R Temp",
        col2: "GR1",
        col3: "℃",
        col4: "ht2_temp",
        col5: "ht2_temp",
        col6: "ht2_temp",
        col7: "ht2_temp",
        col8: "ht2_temp",
        col9: "ht2_temp",
        col10: "ht2_temp",
        col11: "ht2_temp",
        col12: "ht2_temp",
        col13: "POP_SMU_EVENT_HEATER",
      },
      {
        idx: 44,
        col1: "G/R Temp",
        col2: "GR2",
        col3: "℃",
        col4: "ht4_temp",
        col5: "ht4_temp",
        col6: "ht4_temp",
        col7: "ht4_temp",
        col8: "ht4_temp",
        col9: "ht4_temp",
        col10: "ht4_temp",
        col11: "ht4_temp",
        col12: "ht4_temp",
        col13: "POP_SMU_EVENT_HEATER",
      },
      {
        idx: 45,
        col1: "G/R Temp",
        col2: "GR3",
        col3: "℃",
        col4: "ht6_temp",
        col5: "ht6_temp",
        col6: "ht6_temp",
        col7: "ht6_temp",
        col8: "ht6_temp",
        col9: "ht6_temp",
        col10: "ht6_temp",
        col11: "ht6_temp",
        col12: "ht6_temp",
        col13: "POP_SMU_EVENT_HEATER",
      },
      {
        idx: 46,
        col1: "G/R Temp",
        col2: "GR4",
        col3: "℃",
        col4: "ht8_temp",
        col5: "ht8_temp",
        col6: "ht8_temp",
        col7: "ht8_temp",
        col8: "ht8_temp",
        col9: "ht8_temp",
        col10: "ht8_temp",
        col11: "ht8_temp",
        col12: "ht8_temp",
        col13: "POP_SMU_EVENT_HEATER",
      },
      {
        idx: 47,
        col1: "G/R Temp",
        col2: "GR5",
        col3: "℃",
        col4: "ht10_temp",
        col5: "ht10_temp",
        col6: "ht10_temp",
        col7: "ht10_temp",
        col8: "ht10_temp",
        col9: "ht10_temp",
        col10: "ht10_temp",
        col11: "ht10_temp",
        col12: "ht10_temp",
        col13: "POP_SMU_EVENT_HEATER",
      },
      {
        idx: 48,
        col1: "Through put",
        col2: "",
        col3: "g/min",
        col4: "THROUGHPUT",
        col5: "THROUGHPUT",
        col6: "THROUGHPUT",
        col7: "THROUGHPUT",
        col8: "THROUGHPUT",
        col9: "THROUGHPUT",
        col10: "THROUGHPUT",
        col11: "THROUGHPUT",
        col12: "THROUGHPUT",
        col13: "POP_SMU_GPINFO",
      }
    ],
    key: 0,
    otherDataRow: [],
    interval: null,
    headers: [],
    grSpeedArr: [],
    grTempArr: [],
    winderSpeedArr: [],
    throughputArr: [],
    orSpeedArr: [],
    wdSpeedArr: [],
    gpSpeedArr: []
  }),
  created() {
    this.getMonitoringData();
    this.getMonitoringData2();
  },
  beforeDestroy() {
    clearInterval(this.interval);
  },
  watch: {
    lst_line(val) {
      if(val) {
        this.getMonitoringData();
        this.getMonitoringData2();
      }
    }
  },
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    gridHeight() {
      return this.formContainerHeight - 400;
    },
    masterContainerHeight() {
      return this.formContainerHeight - 400;
    },
  },
  async mounted() {
    this.autoRefresh();
  },
  methods: {
    autoRefresh() {
      this.interval = setInterval(() => {
        this.getMonitoringData();
        this.getMonitoringData2();
      }, 60 * 1000);
    },    
    async getMonitoringDataOtherTables(strings, tables) {
      // console.log("getMonitoringDataOtherTables:", strings, tables);
      const monitoring_data_other_tables = await this._callProcedure(
        "mes_sel_meyn100_select_monitoring2",
        [strings, tables]
      );
      this.otherDataRow.push(monitoring_data_other_tables);
    },
    async getMonitoringData() {
      // console.log("getMonitoringData!")
      this.otherDataRow = [];
      const newDataRow = this.lst_line === "#1" ? this.datarow : this.datarow2;
      //this get the array contains only tables's name
      let tables = [...new Set(newDataRow.map((item) => item.col13))];
      // console.log("tables:", tables)
      //END-this get the array contains only tables's name

      //this create query string and tables names to run the get data function dynamic depend on tables, exclude SCADA
      let table_tag_string = [];
      newDataRow.forEach((e) => {
        if (e.col13 != "POP_SCADA_TAG_UPDATE" && e.col13 != "") {
          let obj = {};
          obj[e.col13] = e.col4;
          table_tag_string.push(obj);
        }
      });
      // console.log("table_tag_string:", table_tag_string)
      let promises = tables.map(async (e) => {
        // console.log("e:", e)
        if (e != "POP_SCADA_TAG_UPDATE" && e.col13 != "") {
          let tags_string = "";
          table_tag_string.forEach((_e) => {
            // console.log("_e:", _e)
            if (tags_string !== "") {
              // console.log("aa", _e[e])
              if (_e[e] !== undefined) {
                tags_string = tags_string + "," + _e[e];
              } else {
                // console.log("vô đây")
              }
            } else {
              // console.log("bb", _e[e])
              if (_e[e] !== undefined) {
                tags_string = _e[e];
              }
            }
          });
          // console.log("tags_string", tags_string)
          if (tags_string !== "") {
            //this is the get data function, exclude SCADA
            await this.getMonitoringDataOtherTables(tags_string, e);
            //END-this is the get data function, exclude SCADA
          }
        }
      });

      await Promise.all(promises);
      //END-this create query string and tables names to run the get data function dynamic depend on tables, exclude SCADA
      // console.log("otherDataRow:", this.otherDataRow)
      //this turn the others table's data to a format that match with data from SCADA as a Temporary array
      let tempData = {};
      if(this.otherDataRow.length) {
        this.otherDataRow.forEach((e) => {
          // console.log("otherDataRow e", e)
          e.map((_e, i) => {
            for (const key in _e) {
              if (Object.hasOwnProperty.call(_e, key)) {
                const element = _e[key];
                // console.log("element:", element)
                let key_name = key + "_#1" + (i + 1);
                // console.log("key_name", key_name)
                tempData[key_name] = element;
                // console.log(`tempData[${key_name}]:`, tempData[key_name])
              }
            }
          });
        });
      }
      //END-this turn the others table's data to a format that match with data from SCADA as a Temporary array

      //this get the data from SCADA
      const monitoring_data = await this._callProcedure(
        "mes_sel_meyn100_select_monitoring"
      );
      //END-this get the data from SCADA

      //this create a mapping array to map all the data's value to the table
      let monitoring_data_obj = JSON.parse(monitoring_data[0].VALUE);
      let tempDataRow = [
        {
          idx: 0,
          col1: "ETR Temp",
          col2: "Zone #1",
          col3: "℃",
          col4: "DSD.RS485.1TIC_2111PV",
          col5: "DSD.RS485.1TIC_2111PV",
          col6: "DSD.RS485.1TIC_2131PV",
          col7: "DSD.RS485.1TIC_2131PV",
          col8: "DSD.RS485.1TIC_2151PV",
          col9: "DSD.RS485.1TIC_2161PV",
          col10: "DSD.RS485.1TIC_2171PV",
          col11: "DSD.RS485.1TIC_2181PV",
          col12: "DSD.RS485.1TIC_2191PV",
          col13: "POP_SCADA_TAG_UPDATE",
        },
        {
          idx: 1,
          col1: "ETR Temp",
          col2: "Zone #2",
          col3: "℃",
          col4: "DSD.RS485.1TIC_2112PV",
          col5: "DSD.RS485.1TIC_2112PV",
          col6: "DSD.RS485.1TIC_2132PV",
          col7: "DSD.RS485.1TIC_2132PV",
          col8: "DSD.RS485.1TIC_2152PV",
          col9: "DSD.RS485.1TIC_2162PV",
          col10: "DSD.RS485.1TIC_2172PV",
          col11: "DSD.RS485.1TIC_2182PV",
          col12: "DSD.RS485.1TIC_2192PV",
          col13: "POP_SCADA_TAG_UPDATE",
        },
        {
          idx: 2,
          col1: "ETR Temp",
          col2: "Zone #3",
          col3: "℃",
          col4: "DSD.RS485.1TIC_2113PV",
          col5: "DSD.RS485.1TIC_2113PV",
          col6: "DSD.RS485.1TIC_2133PV",
          col7: "DSD.RS485.1TIC_2133PV",
          col8: "DSD.RS485.1TIC_2153PV",
          col9: "DSD.RS485.1TIC_2163PV",
          col10: "DSD.RS485.1TIC_2173PV",
          col11: "DSD.RS485.1TIC_2183PV",
          col12: "DSD.RS485.1TIC_2193PV",
          col13: "POP_SCADA_TAG_UPDATE",
        },
        {
          idx: 3,
          col1: "ETR Temp",
          col2: "Zone #4",
          col3: "℃",
          col4: "DSD.RS485.1TIC_2114PV",
          col5: "DSD.RS485.1TIC_2114PV",
          col6: "DSD.RS485.1TIC_2134PV",
          col7: "DSD.RS485.1TIC_2134PV",
          col8: "DSD.RS485.1TIC_2154PV",
          col9: "DSD.RS485.1TIC_2164PV",
          col10: "DSD.RS485.1TIC_2174PV",
          col11: "DSD.RS485.1TIC_2184PV",
          col12: "DSD.RS485.1TIC_2194PV",
          col13: "POP_SCADA_TAG_UPDATE",
        },
        {
          idx: 4,
          col1: "ETR Temp",
          col2: "Zone #5",
          col3: "℃",
          col4: "DSD.RS485.1TIC_2115PV",
          col5: "DSD.RS485.1TIC_2115PV",
          col6: "DSD.RS485.1TIC_2135PV",
          col7: "DSD.RS485.1TIC_2135PV",
          col8: "DSD.RS485.1TIC_2155PV",
          col9: "DSD.RS485.1TIC_2165PV",
          col10: "DSD.RS485.1TIC_2175PV",
          col11: "DSD.RS485.1TIC_2185PV",
          col12: "DSD.RS485.1TIC_2195PV",
          col13: "POP_SCADA_TAG_UPDATE",
        },
        {
          idx: 5,
          col1: "ETR Temp",
          col2: "Zone #6",
          col3: "℃",
          col4: "DSD.RS485.1TIC_2116PV",
          col5: "DSD.RS485.1TIC_2116PV",
          col6: "DSD.RS485.1TIC_2136PV",
          col7: "DSD.RS485.1TIC_2136PV",
          col8: "N/A",
          col9: "N/A",
          col10: "N/A",
          col11: "N/A",
          col12: "N/A",
          col13: "POP_SCADA_TAG_UPDATE",
        },
        {
          idx: 6,
          col1: "ETR Head Pres",
          col2: "",
          col3: "psi",
          col4: "DSD.RS485.1PIC_2110PV",
          col5: "DSD.RS485.1PIC_2110PV",
          col6: "DSD.RS485.1PIC_2130PV",
          col7: "DSD.RS485.1PIC_2130PV",
          col8: "DSD.RS485.1PIC_2150PV",
          col9: "DSD.RS485.1PIC_2160PV",
          col10: "DSD.RS485.1PIC_2170PV",
          col11: "DSD.RS485.1PIC_2180PV",
          col12: "DSD.RS485.1PIC_2190PV",
          col13: "POP_SCADA_TAG_UPDATE",
        },
        {
          idx: 7,
          col1: "ETR Head Temp",
          col2: "",
          col3: "℃",
          col4: "DSD.1.TPT_2110T",
          col5: "DSD.1.TPT_2110T",
          col6: "DSD.1.TPT_2130T",
          col7: "DSD.1.TPT_2130T",
          col8: "DSD.1.TPT_2150T",
          col9: "DSD.1.TPT_2160T",
          col10: "DSD.1.TPT_2170T",
          col11: "DSD.1.TPT_2180T",
          col12: "DSD.1.TPT_2190T",
          col13: "POP_SCADA_TAG_UPDATE",
        },
        {
          idx: 8,
          col1: "Spin Block Temp",
          col2: "",
          col3: "℃",
          col4: "DSD.RS485.1TIC_2211PV",
          col5: "DSD.RS485.1TIC_2221PV",
          col6: "DSD.RS485.1TIC_2231PV",
          col7: "DSD.RS485.1TIC_2241PV",
          col8: "DSD.RS485.1TIC_2251PV",
          col9: "DSD.RS485.1TIC_2261PV",
          col10: "DSD.RS485.1TIC_2271PV",
          col11: "DSD.RS485.1TIC_2281PV",
          col12: "DSD.RS485.1TIC_2291PV",
          col13: "POP_SCADA_TAG_UPDATE",
        },
        {
          idx: 9,
          col1: "G/P Heater Temp",
          col2: "#1",
          col3: "℃",
          col4: "DSD.RS485.1TIC_2212aPV",
          col5: "DSD.RS485.1TIC_2222aPV",
          col6: "DSD.RS485.1TIC_2232aPV",
          col7: "DSD.RS485.1TIC_2242aPV",
          col8: "DSD.RS485.1TIC_2252aPV",
          col9: "DSD.RS485.1TIC_2262aPV",
          col10: "DSD.RS485.1TIC_2272aPV",
          col11: "DSD.RS485.1TIC_2282aPV",
          col12: "DSD.RS485.1TIC_2292aPV",
          col13: "POP_SCADA_TAG_UPDATE",
        },
        {
          idx: 10,
          col1: "G/P Heater Temp",
          col2: "#2",
          col3: "℃",
          col4: "DSD.RS485.1TIC_2212bPV",
          col5: "DSD.RS485.1TIC_2222bPV",
          col6: "DSD.RS485.1TIC_2232bPV",
          col7: "DSD.RS485.1TIC_2242bPV",
          col8: "DSD.RS485.1TIC_2252bPV",
          col9: "DSD.RS485.1TIC_2262bPV",
          col10: "DSD.RS485.1TIC_2272bPV",
          col11: "DSD.RS485.1TIC_2282bPV",
          col12: "DSD.RS485.1TIC_2292bPV",
          col13: "POP_SCADA_TAG_UPDATE",
        },
        {
          idx: 11,
          col1: "G/P Heater Temp",
          col2: "#3",
          col3: "℃",
          col4: "N/A",
          col5: "N/A",
          col6: "N/A",
          col7: "N/A",
          col8: "DSD.RS485.1TIC_2252cPV",
          col9: "DSD.RS485.1TIC_2262cPV",
          col10: "DSD.RS485.1TIC_2272cPV",
          col11: "DSD.RS485.1TIC_2282cPV",
          col12: "DSD.RS485.1TIC_2292cPV",
          col13: "POP_SCADA_TAG_UPDATE",
        },
        {
          idx: 12,
          col1: "G/P-In Pres",
          col2: "",
          col3: "psi",
          col4: "DSD.1.TPT_2210P",
          col5: "DSD.1.TPT_2220P",
          col6: "DSD.1.TPT_2230P",
          col7: "DSD.1.TPT_2240P",
          col8: "DSD.1.TPT_2250P",
          col9: "DSD.1.TPT_2260P",
          col10: "DSD.1.TPT_2270P",
          col11: "DSD.1.TPT_2280P",
          col12: "DSD.1.TPT_2290P",
          col13: "POP_SCADA_TAG_UPDATE",
        },
        {
          idx: 13,
          col1: "G/P-In Temp",
          col2: "",
          col3: "℃",
          col4: "DSD.1.TPT_2210T",
          col5: "DSD.1.TPT_2220T",
          col6: "DSD.1.TPT_2230T",
          col7: "DSD.1.TPT_2240T",
          col8: "DSD.1.TPT_2250T",
          col9: "DSD.1.TPT_2260T",
          col10: "DSD.1.TPT_2270T",
          col11: "DSD.1.TPT_2280T",
          col12: "DSD.1.TPT_2290T",
          col13: "POP_SCADA_TAG_UPDATE",
        },
        {
          idx: 14,
          col1: "G/P-Out Pres",
          col2: "",
          col3: "psi",
          col4: "DSD.1.TPT_2211P",
          col5: "DSD.1.TPT_2221P",
          col6: "DSD.1.TPT_2231P",
          col7: "DSD.1.TPT_2241P",
          col8: "DSD.1.TPT_2251P",
          col9: "DSD.1.TPT_2261P",
          col10: "DSD.1.TPT_2271P",
          col11: "DSD.1.TPT_2281P",
          col12: "DSD.1.TPT_2291P",
          col13: "POP_SCADA_TAG_UPDATE",
        },
        {
          idx: 15,
          col1: "G/P-Out Temp",
          col2: "",
          col3: "℃",
          col4: "DSD.1.TPT_2211T",
          col5: "DSD.1.TPT_2221T",
          col6: "DSD.1.TPT_2231T",
          col7: "DSD.1.TPT_2241T",
          col8: "DSD.1.TPT_2251T",
          col9: "DSD.1.TPT_2261T",
          col10: "DSD.1.TPT_2271T",
          col11: "DSD.1.TPT_2281T",
          col12: "DSD.1.TPT_2291T",
          col13: "POP_SCADA_TAG_UPDATE",
        },
        {
          idx: 16,
          col1: "Hood Temp",
          col2: "#1",
          col3: "℃",
          col4: "DSD.RS485.1TIC_2311PV",
          col5: "DSD.RS485.1TIC_2321PV",
          col6: "DSD.RS485.1TIC_2331PV",
          col7: "DSD.RS485.1TIC_2341PV",
          col8: "DSD.RS485.1TIC_2351PV",
          col9: "DSD.RS485.1TIC_2361PV",
          col10: "DSD.RS485.1TIC_2371PV",
          col11: "DSD.RS485.1TIC_2381PV",
          col12: "DSD.RS485.1TIC_2391PV",
          col13: "POP_SCADA_TAG_UPDATE",
        },
        {
          idx: 17,
          col1: "Hood Temp",
          col2: "#2",
          col3: "℃",
          col4: "DSD.RS485.1TIC_2312PV",
          col5: "DSD.RS485.1TIC_2322PV",
          col6: "DSD.RS485.1TIC_2332PV",
          col7: "DSD.RS485.1TIC_2342PV",
          col8: "DSD.RS485.1TIC_2352PV",
          col9: "DSD.RS485.1TIC_2362PV",
          col10: "DSD.RS485.1TIC_2372PV",
          col11: "DSD.RS485.1TIC_2382PV",
          col12: "DSD.RS485.1TIC_2392PV",
          col13: "POP_SCADA_TAG_UPDATE",
        },
        {
          idx: 18,
          col1: "Hood Temp",
          col2: "#3",
          col3: "℃",
          col4: "DSD.RS485.1TIC_2313PV",
          col5: "DSD.RS485.1TIC_2323PV",
          col6: "DSD.RS485.1TIC_2333PV",
          col7: "DSD.RS485.1TIC_2343PV",
          col8: "DSD.RS485.1TIC_2353PV",
          col9: "DSD.RS485.1TIC_2363PV",
          col10: "DSD.RS485.1TIC_2373PV",
          col11: "DSD.RS485.1TIC_2383PV",
          col12: "DSD.RS485.1TIC_2393PV",
          col13: "POP_SCADA_TAG_UPDATE",
        },
        {
          idx: 19,
          col1: "Hood Temp",
          col2: "#4",
          col3: "℃",
          col4: "DSD.RS485.1TIC_2314PV",
          col5: "DSD.RS485.1TIC_2324PV",
          col6: "DSD.RS485.1TIC_2334PV",
          col7: "DSD.RS485.1TIC_2344PV",
          col8: "DSD.RS485.1TIC_2354PV",
          col9: "DSD.RS485.1TIC_2364PV",
          col10: "DSD.RS485.1TIC_2374PV",
          col11: "DSD.RS485.1TIC_2384PV",
          col12: "DSD.RS485.1TIC_2394PV",
          col13: "POP_SCADA_TAG_UPDATE",
        },
        {
          idx: 20,
          col1: "Hood Temp",
          col2: "#5",
          col3: "℃",
          col4: "N/A",
          col5: "N/A",
          col6: "N/A",
          col7: "N/A",
          col8: "DSD.RS485.1TIC_2355PV",
          col9: "DSD.RS485.1TIC_2365PV",
          col10: "DSD.RS485.1TIC_2375PV",
          col11: "DSD.RS485.1TIC_2385PV",
          col12: "DSD.RS485.1TIC_2395PV",
          col13: "POP_SCADA_TAG_UPDATE",
        },
        {
          idx: 21,
          col1: "Hood Temp",
          col2: "#6",
          col3: "℃",
          col4: "N/A",
          col5: "N/A",
          col6: "N/A",
          col7: "N/A",
          col8: "DSD.RS485.1TIC_2356PV",
          col9: "DSD.RS485.1TIC_2366PV",
          col10: "DSD.RS485.1TIC_2376PV",
          col11: "DSD.RS485.1TIC_2386PV",
          col12: "DSD.RS485.1TIC_2396PV",
          col13: "POP_SCADA_TAG_UPDATE",
        },
        {
          idx: 22,
          col1: "Quench Air Press",
          col2: "",
          col3: "mmH2O",
          col4: "DSD.RS485.PIC_2310PV",
          col5: "DSD.RS485.PIC_2310PV",
          col6: "DSD.RS485.PIC_2310PV",
          col7: "DSD.RS485.PIC_2310PV",
          col8: "DSD.RS485.PIC_2310PV",
          col9: "DSD.RS485.PIC_2310PV",
          col10: "DSD.RS485.PIC_2310PV",
          col11: "DSD.RS485.PIC_2310PV",
          col12: "DSD.RS485.PIC_2310PV",
          col13: "POP_SCADA_TAG_UPDATE",
        },
        {
          idx: 23,
          col1: "Quench Air Temp",
          col2: "",
          col3: "℃",
          col4: "DSD.1.TE_2310T",
          col5: "DSD.1.TE_2310T",
          col6: "DSD.1.TE_2310T",
          col7: "DSD.1.TE_2310T",
          col8: "DSD.1.TE_2310T",
          col9: "DSD.1.TE_2310T",
          col10: "DSD.1.TE_2310T",
          col11: "DSD.1.TE_2310T",
          col12: "DSD.1.TE_2310T",
          col13: "POP_SCADA_TAG_UPDATE",
        },
        {
          idx: 24,
          col1: "Quench Air Level",
          col2: "#1",
          col3: "mmH2O",
          col4: "DSD.1.DPT_2311P",
          col5: "DSD.1.DPT_2321P",
          col6: "DSD.1.DPT_2331P",
          col7: "DSD.1.DPT_2341P",
          col8: "DSD.1.DPT_2351P",
          col9: "DSD.1.DPT_2361P",
          col10: "DSD.1.DPT_2371P",
          col11: "DSD.1.DPT_2381P",
          col12: "DSD.1.DPT_2391P",
          col13: "POP_SCADA_TAG_UPDATE",
        },
        {
          idx: 25,
          col1: "Quench Air Level",
          col2: "#2",
          col3: "mmH2O",
          col4: "DSD.1.DPT_2312P",
          col5: "DSD.1.DPT_2322P",
          col6: "DSD.1.DPT_2332P",
          col7: "DSD.1.DPT_2342P",
          col8: "DSD.1.DPT_2352P",
          col9: "DSD.1.DPT_2362P",
          col10: "DSD.1.DPT_2372P",
          col11: "DSD.1.DPT_2382P",
          col12: "DSD.1.DPT_2392P",
          col13: "POP_SCADA_TAG_UPDATE",
        },
        {
          idx: 26,
          col1: "Quench Air Level",
          col2: "#3",
          col3: "mmH2O",
          col4: "DSD.1.DPT_2313P",
          col5: "DSD.1.DPT_2323P",
          col6: "DSD.1.DPT_2333P",
          col7: "DSD.1.DPT_2343P",
          col8: "DSD.1.DPT_2353P",
          col9: "DSD.1.DPT_2363P",
          col10: "DSD.1.DPT_2373P",
          col11: "DSD.1.DPT_2383P",
          col12: "DSD.1.DPT_2393P",
          col13: "POP_SCADA_TAG_UPDATE",
        },
        {
          idx: 27,
          col1: "Quench Air Level",
          col2: "#4",
          col3: "mmH2O",
          col4: "DSD.1.DPT_2314P",
          col5: "DSD.1.DPT_2324P",
          col6: "DSD.1.DPT_2334P",
          col7: "DSD.1.DPT_2344P",
          col8: "DSD.1.DPT_2354P",
          col9: "DSD.1.DPT_2364P",
          col10: "DSD.1.DPT_2374P",
          col11: "DSD.1.DPT_2384P",
          col12: "DSD.1.DPT_2394P",
          col13: "POP_SCADA_TAG_UPDATE",
        },
        {
          idx: 28,
          col1: "Quench Air Level",
          col2: "#5",
          col3: "mmH2O",
          col4: "N/A",
          col5: "N/A",
          col6: "N/A",
          col7: "N/A",
          col8: "DSD.1.DPT_2355P",
          col9: "DSD.1.DPT_2365P",
          col10: "DSD.1.DPT_2375P",
          col11: "DSD.1.DPT_2385P",
          col12: "DSD.1.DPT_2395P",
          col13: "POP_SCADA_TAG_UPDATE",
        },
        {
          idx: 29,
          col1: "Quench Air Level",
          col2: "#6",
          col3: "mmH2O",
          col4: "N/A",
          col5: "N/A",
          col6: "N/A",
          col7: "N/A",
          col8: "DSD.1.DPT_2356P",
          col9: "DSD.1.DPT_2366P",
          col10: "DSD.1.DPT_2376P",
          col11: "DSD.1.DPT_2386P",
          col12: "DSD.1.DPT_2396P",
          col13: "POP_SCADA_TAG_UPDATE",
        },
        // block
        /* {
          idx: 36,
          col1: "G/R Speed",
          col2: "TGR",
          col3: "mpm",
          col4: "r1_speed_#11",
          col5: "r1_speed_#12",
          col6: "r1_speed_#13",
          col7: "r1_speed_#14",
          col8: "r1_speed_#15",
          col9: "r1_speed_#16",
          col10: "r1_speed_#17",
          col11: "r1_speed_#18",
          col12: "r1_speed_#19",
          col13: "POP_SMU_EVENT_ROLL",
        },
        {
          idx: 37,
          col1: "G/R Speed",
          col2: "GR1",
          col3: "mpm",
          col4: "r3_speed_#11",
          col5: "r3_speed_#12",
          col6: "r3_speed_#13",
          col7: "r3_speed_#14",
          col8: "r3_speed_#15",
          col9: "r3_speed_#16",
          col10: "r3_speed_#17",
          col11: "r3_speed_#18",
          col12: "r3_speed_#19",
          col13: "POP_SMU_EVENT_ROLL",
        },
        {
          idx: 38,
          col1: "G/R Speed",
          col2: "GR2",
          col3: "mpm",
          col4: "r5_speed_#11",
          col5: "r5_speed_#12",
          col6: "r5_speed_#13",
          col7: "r5_speed_#14",
          col8: "r5_speed_#15",
          col9: "r5_speed_#16",
          col10: "r5_speed_#17",
          col11: "r5_speed_#18",
          col12: "r5_speed_#19",
          col13: "POP_SMU_EVENT_ROLL",
        },
        {
          idx: 39,
          col1: "G/R Speed",
          col2: "GR3",
          col3: "mpm",
          col4: "r7_speed_#11",
          col5: "r7_speed_#12",
          col6: "r7_speed_#13",
          col7: "r7_speed_#14",
          col8: "r7_speed_#15",
          col9: "r7_speed_#16",
          col10: "r7_speed_#17",
          col11: "r7_speed_#18",
          col12: "r7_speed_#19",
          col13: "POP_SMU_EVENT_ROLL",
        },
        {
          idx: 40,
          col1: "G/R Speed",
          col2: "GR4",
          col3: "mpm",
          col4: "r9_speed_#11",
          col5: "r9_speed_#12",
          col6: "r9_speed_#13",
          col7: "r9_speed_#14",
          col8: "r9_speed_#15",
          col9: "r9_speed_#16",
          col10: "r9_speed_#17",
          col11: "r9_speed_#18",
          col12: "r9_speed_#19",
          col13: "POP_SMU_EVENT_ROLL",
        },
        {
          idx: 41,
          col1: "G/R Speed",
          col2: "GR5",
          col3: "mpm",
          col4: "r11_speed_#11",
          col5: "r11_speed_#12",
          col6: "r11_speed_#13",
          col7: "r11_speed_#14",
          col8: "r11_speed_#15",
          col9: "r11_speed_#16",
          col10: "r11_speed_#17",
          col11: "r11_speed_#18",
          col12: "r11_speed_#19",
          col13: "POP_SMU_EVENT_ROLL",
        },  */
        // #block
        // block
        /* {
          idx: 42,
          col1: "Winder Speed",
          col2: "W/D",
          col3: "mpm",
          col4: "windingspeed_#11",
          col5: "windingspeed_#12",
          col6: "windingspeed_#13",
          col7: "windingspeed_#14",
          col8: "windingspeed_#15",
          col9: "windingspeed_#16",
          col10: "windingspeed_#17",
          col11: "windingspeed_#18",
          col12: "windingspeed_#19",
          col13: "POP_SMU_YBMSPARAM",
        }, */
        // #block
        // block
        /* {
          idx: 43,
          col1: "G/R Temp",
          col2: "GR1",
          col3: "℃",
          col4: "ht2_temp_#11",
          col5: "ht2_temp_#12",
          col6: "ht2_temp_#13",
          col7: "ht2_temp_#14",
          col8: "ht2_temp_#15",
          col9: "ht2_temp_#16",
          col10: "ht2_temp_#17",
          col11: "ht2_temp_#18",
          col12: "ht2_temp_#19",
          col13: "POP_SMU_EVENT_HEATER",
        },
        {
          idx: 44,
          col1: "G/R Temp",
          col2: "GR2",
          col3: "℃",
          col4: "ht4_temp_#11",
          col5: "ht4_temp_#12",
          col6: "ht4_temp_#13",
          col7: "ht4_temp_#14",
          col8: "ht4_temp_#15",
          col9: "ht4_temp_#16",
          col10: "ht4_temp_#17",
          col11: "ht4_temp_#18",
          col12: "ht4_temp_#19",
          col13: "POP_SMU_EVENT_HEATER",
        },
        {
          idx: 45,
          col1: "G/R Temp",
          col2: "GR3",
          col3: "℃",
          col4: "ht6_temp_#11",
          col5: "ht6_temp_#12",
          col6: "ht6_temp_#13",
          col7: "ht6_temp_#14",
          col8: "ht6_temp_#15",
          col9: "ht6_temp_#16",
          col10: "ht6_temp_#17",
          col11: "ht6_temp_#18",
          col12: "ht6_temp_#19",
          col13: "POP_SMU_EVENT_HEATER",
        },
        {
          idx: 46,
          col1: "G/R Temp",
          col2: "GR4",
          col3: "℃",
          col4: "ht8_temp_#11",
          col5: "ht8_temp_#12",
          col6: "ht8_temp_#13",
          col7: "ht8_temp_#14",
          col8: "ht8_temp_#15",
          col9: "ht8_temp_#16",
          col10: "ht8_temp_#17",
          col11: "ht8_temp_#18",
          col12: "ht8_temp_#19",
          col13: "POP_SMU_EVENT_HEATER",
        },
        {
          idx: 47,
          col1: "G/R Temp",
          col2: "GR5",
          col3: "℃",
          col4: "ht10_temp_#11",
          col5: "ht10_temp_#12",
          col6: "ht10_temp_#13",
          col7: "ht10_temp_#14",
          col8: "ht10_temp_#15",
          col9: "ht10_temp_#16",
          col10: "ht10_temp_#17",
          col11: "ht10_temp_#18",
          col12: "ht10_temp_#19",
          col13: "POP_SMU_EVENT_HEATER",
        }, */
        // #block
        // block
        /* {
          idx: 48,
          col1: "Through put",
          col2: "",
          col3: "g/min",
          col4: "THROUGHPUT_#11",
          col5: "THROUGHPUT_#12",
          col6: "THROUGHPUT_#13",
          col7: "THROUGHPUT_#14",
          col8: "THROUGHPUT_#15",
          col9: "THROUGHPUT_#16",
          col10: "THROUGHPUT_#17",
          col11: "THROUGHPUT_#18",
          col12: "THROUGHPUT_#19",
          col13: "POP_SMU_GPINFO",
        }, */
        // # block
        //{idx:49   , col1: "Tension value",	   col2: "T/D"	,	   col3: "-",                  col4:"",                        col5:"",                        col6:"",                        col7:"",                        col8:"",                        col9:"",                        col10:"",                       col11:"",                       col12:"",                             col13:""},
        //{idx:50   , col1: "Doffing time",	     col2: "Set"	,	   col3: "Min:Sec",	           col4:"",                        col5:"",                        col6:"",                        col7:"",                        col8:"",                        col9:"",                        col10:"",                       col11:"",                       col12:"",                             col13:""},
      ];
      let tempDataRow2 = [
        {
          idx: 0,
          col1: "ETR Temp",
          col2: "Zone #1",
          col3: "℃",
          col4: "DSD.RS485.2.TIC_2111PV",
          col5: "DSD.RS485.2.TIC_2111PV",
          col6: "DSD.RS485.2.TIC_2131PV",
          col7: "DSD.RS485.2.TIC_2131PV",
          col8: "DSD.RS485.2.TIC_2151PV",
          col9: "DSD.RS485.2.TIC_2161PV",
          col10: "DSD.RS485.2.TIC_2171PV",
          col11: "DSD.RS485.2.TIC_2181PV",
          col12: "DSD.RS485.2.TIC_2191PV",
          col13: "POP_SCADA_TAG_UPDATE",
        },
        {
          idx: 1,
          col1: "ETR Temp",
          col2: "Zone #2",
          col3: "℃",
          col4: "DSD.RS485.2.TIC_2112PV",
          col5: "DSD.RS485.2.TIC_2112PV",
          col6: "DSD.RS485.2.TIC_2132PV",
          col7: "DSD.RS485.2.TIC_2132PV",
          col8: "DSD.RS485.2.TIC_2152PV",
          col9: "DSD.RS485.2.TIC_2162PV",
          col10: "DSD.RS485.2.TIC_2172PV",
          col11: "DSD.RS485.2.TIC_2182PV",
          col12: "DSD.RS485.2.TIC_2192PV",
          col13: "POP_SCADA_TAG_UPDATE",
        },
        {
          idx: 2,
          col1: "ETR Temp",
          col2: "Zone #3",
          col3: "℃",
          col4: "DSD.RS485.2.TIC_2113PV",
          col5: "DSD.RS485.2.TIC_2113PV",
          col6: "DSD.RS485.2.TIC_2133PV",
          col7: "DSD.RS485.2.TIC_2133PV",
          col8: "DSD.RS485.2.TIC_2153PV",
          col9: "DSD.RS485.2.TIC_2163PV",
          col10: "DSD.RS485.2.TIC_2173PV",
          col11: "DSD.RS485.2.TIC_2183PV",
          col12: "DSD.RS485.2.TIC_2193PV",
          col13: "POP_SCADA_TAG_UPDATE",
        },
        {
          idx: 3,
          col1: "ETR Temp",
          col2: "Zone #4",
          col3: "℃",
          col4: "DSD.RS485.2.TIC_2114PV",
          col5: "DSD.RS485.2.TIC_2114PV",
          col6: "DSD.RS485.2.TIC_2134PV",
          col7: "DSD.RS485.2.TIC_2134PV",
          col8: "DSD.RS485.2.TIC_2154PV",
          col9: "DSD.RS485.2.TIC_2164PV",
          col10: "DSD.RS485.2.TIC_2174PV",
          col11: "DSD.RS485.2.TIC_2184PV",
          col12: "DSD.RS485.2.TIC_2194PV",
          col13: "POP_SCADA_TAG_UPDATE",
        },
        {
          idx: 4,
          col1: "ETR Temp",
          col2: "Zone #5",
          col3: "℃",
          col4: "DSD.RS485.2.TIC_2115PV",
          col5: "DSD.RS485.2.TIC_2115PV",
          col6: "DSD.RS485.2.TIC_2135PV",
          col7: "DSD.RS485.2.TIC_2135PV",
          col8: "DSD.RS485.2.TIC_2155PV",
          col9: "DSD.RS485.2.TIC_2165PV",
          col10: "DSD.RS485.2.TIC_2175PV",
          col11: "DSD.RS485.2.TIC_2185PV",
          col12: "DSD.RS485.2.TIC_2195PV",
          col13: "POP_SCADA_TAG_UPDATE",
        },
        {
          idx: 5,
          col1: "ETR Temp",
          col2: "Zone #6",
          col3: "℃",
          col4: "DSD.RS485.2.TIC_2116PV",
          col5: "DSD.RS485.2.TIC_2116PV",
          col6: "DSD.RS485.2.TIC_2136PV",
          col7: "DSD.RS485.2.TIC_2136PV",
          col8: "N/A",
          col9: "N/A",
          col10: "N/A",
          col11: "N/A",
          col12: "N/A",
          col13: "POP_SCADA_TAG_UPDATE",
        },
        {
          idx: 6,
          col1: "ETR Head Pres",
          col2: "",
          col3: "psi",
          col4: "DSD.RS485.2.PIC_2110PV",
          col5: "DSD.RS485.2.PIC_2110PV",
          col6: "DSD.RS485.2.PIC_2130PV",
          col7: "DSD.RS485.2.PIC_2130PV",
          col8: "DSD.RS485.2.PIC_2150PV",
          col9: "DSD.RS485.2.PIC_2160PV",
          col10: "DSD.RS485.2.PIC_2170PV",
          col11: "DSD.RS485.2.PIC_2180PV",
          col12: "DSD.RS485.2.PIC_2190PV",
          col13: "POP_SCADA_TAG_UPDATE",
        },
        {
          idx: 7,
          col1: "ETR Head Temp",
          col2: "",
          col3: "℃",
          col4: "DSD.2.TPT_2110T",
          col5: "DSD.2.TPT_2110T",
          col6: "DSD.2.TPT_2130T",
          col7: "DSD.2.TPT_2130T",
          col8: "DSD.2.TPT_2150T",
          col9: "DSD.2.TPT_2160T",
          col10: "DSD.2.TPT_2170T",
          col11: "DSD.2.TPT_2180T",
          col12: "DSD.2.TPT_2190T",
          col13: "POP_SCADA_TAG_UPDATE",
        },
        {
          idx: 8,
          col1: "Spin Block Temp",
          col2: "",
          col3: "℃",
          col4: "DSD.RS485.2.TIC_2211PV",
          col5: "DSD.RS485.2.TIC_2221PV",
          col6: "DSD.RS485.2.TIC_2231PV",
          col7: "DSD.RS485.2.TIC_2241PV",
          col8: "DSD.RS485.2.TIC_2251PV",
          col9: "DSD.RS485.2.TIC_2261PV",
          col10: "DSD.RS485.2.TIC_2271PV",
          col11: "DSD.RS485.2.TIC_2281PV",
          col12: "DSD.RS485.2.TIC_2291PV",
          col13: "POP_SCADA_TAG_UPDATE",
        },
        {
          idx: 9,
          col1: "G/P Heater Temp",
          col2: "#1",
          col3: "℃",
          col4: "DSD.RS485.2.TIC_2212aPV",
          col5: "DSD.RS485.2.TIC_2222aPV",
          col6: "DSD.RS485.2.TIC_2232aPV",
          col7: "DSD.RS485.2.TIC_2242aPV",
          col8: "DSD.RS485.2.TIC_2252aPV",
          col9: "DSD.RS485.2.TIC_2262aPV",
          col10: "DSD.RS485.2.TIC_2272aPV",
          col11: "DSD.RS485.2.TIC_2282aPV",
          col12: "DSD.RS485.2.TIC_2292aPV",
          col13: "POP_SCADA_TAG_UPDATE",
        },
        {
          idx: 10,
          col1: "G/P Heater Temp",
          col2: "#2",
          col3: "℃",
          col4: "DSD.RS485.2.TIC_2212bPV",
          col5: "DSD.RS485.2.TIC_2222bPV",
          col6: "DSD.RS485.2.TIC_2232bPV",
          col7: "DSD.RS485.2.TIC_2242bPV",
          col8: "DSD.RS485.2.TIC_2252bPV",
          col9: "DSD.RS485.2.TIC_2262bPV",
          col10: "DSD.RS485.2.TIC_2272bPV",
          col11: "DSD.RS485.2.TIC_2282bPV",
          col12: "DSD.RS485.2.TIC_2292bPV",
          col13: "POP_SCADA_TAG_UPDATE",
        },
        {
          idx: 11,
          col1: "G/P Heater Temp",
          col2: "#3",
          col3: "℃",
          col4: "N/A",
          col5: "N/A",
          col6: "N/A",
          col7: "N/A",
          col8: "DSD.RS485.2.TIC_2252cPV",
          col9: "DSD.RS485.2.TIC_2262cPV",
          col10: "DSD.RS485.2.TIC_2272cPV",
          col11: "DSD.RS485.2.TIC_2282cPV",
          col12: "DSD.RS485.2.TIC_2292cPV",
          col13: "POP_SCADA_TAG_UPDATE",
        },
        {
          idx: 12,
          col1: "G/P-In Pres",
          col2: "",
          col3: "psi",
          col4: "DSD.2.TPT_2210P",
          col5: "DSD.2.TPT_2220P",
          col6: "DSD.2.TPT_2230P",
          col7: "DSD.2.TPT_2240P",
          col8: "DSD.2.TPT_2250P",
          col9: "DSD.2.TPT_2260P",
          col10: "DSD.2.TPT_2270P",
          col11: "DSD.2.TPT_2280P",
          col12: "DSD.2.TPT_2290P",
          col13: "POP_SCADA_TAG_UPDATE",
        },
        {
          idx: 13,
          col1: "G/P-In Temp",
          col2: "",
          col3: "℃",
          col4: "DSD.2.TPT_2210T",
          col5: "DSD.2.TPT_2220T",
          col6: "DSD.2.TPT_2230T",
          col7: "DSD.2.TPT_2240T",
          col8: "DSD.2.TPT_2250T",
          col9: "DSD.2.TPT_2260T",
          col10: "DSD.2.TPT_2270T",
          col11: "DSD.2.TPT_2280T",
          col12: "DSD.2.TPT_2290T",
          col13: "POP_SCADA_TAG_UPDATE",
        },
        {
          idx: 14,
          col1: "G/P-Out Pres",
          col2: "",
          col3: "psi",
          col4: "DSD.2.TPT_2211P",
          col5: "DSD.2.TPT_2221P",
          col6: "DSD.2.TPT_2231P",
          col7: "DSD.2.TPT_2241P",
          col8: "DSD.2.TPT_2251P",
          col9: "DSD.2.TPT_2261P",
          col10: "DSD.2.TPT_2271P",
          col11: "DSD.2.TPT_2281P",
          col12: "DSD.2.TPT_2291P",
          col13: "POP_SCADA_TAG_UPDATE",
        },
        {
          idx: 15,
          col1: "G/P-Out Temp",
          col2: "",
          col3: "℃",
          col4: "DSD.2.TPT_2211T",
          col5: "DSD.2.TPT_2221T",
          col6: "DSD.2.TPT_2231T",
          col7: "DSD.2.TPT_2241T",
          col8: "DSD.2.TPT_2251T",
          col9: "DSD.2.TPT_2261T",
          col10: "DSD.2.TPT_2271T",
          col11: "DSD.2.TPT_2281T",
          col12: "DSD.2.TPT_2291T",
          col13: "POP_SCADA_TAG_UPDATE",
        },
        {
          idx: 16,
          col1: "Hood Temp",
          col2: "#1",
          col3: "℃",
          col4: "DSD.RS485.2.TIC_2311PV",
          col5: "DSD.RS485.2.TIC_2321PV",
          col6: "DSD.RS485.2.TIC_2331PV",
          col7: "DSD.RS485.2.TIC_2341PV",
          col8: "DSD.RS485.2.TIC_2351PV",
          col9: "DSD.RS485.2.TIC_2361PV",
          col10: "DSD.RS485.2.TIC_2371PV",
          col11: "DSD.RS485.2.TIC_2381PV",
          col12: "DSD.RS485.2.TIC_2391PV",
          col13: "POP_SCADA_TAG_UPDATE",
        },
        {
          idx: 17,
          col1: "Hood Temp",
          col2: "#2",
          col3: "℃",
          col4: "DSD.RS485.2.TIC_2312PV",
          col5: "DSD.RS485.2.TIC_2322PV",
          col6: "DSD.RS485.2.TIC_2332PV",
          col7: "DSD.RS485.2.TIC_2342PV",
          col8: "DSD.RS485.2.TIC_2352PV",
          col9: "DSD.RS485.2.TIC_2362PV",
          col10: "DSD.RS485.2.TIC_2372PV",
          col11: "DSD.RS485.2.TIC_2382PV",
          col12: "DSD.RS485.2.TIC_2392PV",
          col13: "POP_SCADA_TAG_UPDATE",
        },
        {
          idx: 18,
          col1: "Hood Temp",
          col2: "#3",
          col3: "℃",
          col4: "DSD.RS485.2.TIC_2313PV",
          col5: "DSD.RS485.2.TIC_2323PV",
          col6: "DSD.RS485.2.TIC_2333PV",
          col7: "DSD.RS485.2.TIC_2343PV",
          col8: "DSD.RS485.2.TIC_2353PV",
          col9: "DSD.RS485.2.TIC_2363PV",
          col10: "DSD.RS485.2.TIC_2373PV",
          col11: "DSD.RS485.2.TIC_2383PV",
          col12: "DSD.RS485.2.TIC_2393PV",
          col13: "POP_SCADA_TAG_UPDATE",
        },
        {
          idx: 19,
          col1: "Hood Temp",
          col2: "#4",
          col3: "℃",
          col4: "DSD.RS485.2.TIC_2314PV",
          col5: "DSD.RS485.2.TIC_2324PV",
          col6: "DSD.RS485.2.TIC_2334PV",
          col7: "DSD.RS485.2.TIC_2344PV",
          col8: "DSD.RS485.2.TIC_2354PV",
          col9: "DSD.RS485.2.TIC_2364PV",
          col10: "DSD.RS485.2.TIC_2374PV",
          col11: "DSD.RS485.2.TIC_2384PV",
          col12: "DSD.RS485.2.TIC_2394PV",
          col13: "POP_SCADA_TAG_UPDATE",
        },
        {
          idx: 20,
          col1: "Hood Temp",
          col2: "#5",
          col3: "℃",
          col4: "N/A",
          col5: "N/A",
          col6: "N/A",
          col7: "N/A",
          col8: "DSD.RS485.2.TIC_2355PV",
          col9: "DSD.RS485.2.TIC_2365PV",
          col10: "DSD.RS485.2.TIC_2375PV",
          col11: "DSD.RS485.2.TIC_2385PV",
          col12: "DSD.RS485.2.TIC_2395PV",
          col13: "POP_SCADA_TAG_UPDATE",
        },
        {
          idx: 21,
          col1: "Hood Temp",
          col2: "#6",
          col3: "℃",
          col4: "N/A",
          col5: "N/A",
          col6: "N/A",
          col7: "N/A",
          col8: "DSD.RS485.2.TIC_2356PV",
          col9: "DSD.RS485.2.TIC_2366PV",
          col10: "DSD.RS485.2.TIC_2376PV",
          col11: "DSD.RS485.2.TIC_2386PV",
          col12: "DSD.RS485.2.TIC_2396PV",
          col13: "POP_SCADA_TAG_UPDATE",
        },
        {
          idx: 22,
          col1: "Quench Air Press",
          col2: "",
          col3: "mmH2O",
          col4: "DSD.RS485.2.PIC_2310PV",
          col5: "DSD.RS485.2.PIC_2310PV",
          col6: "DSD.RS485.2.PIC_2310PV",
          col7: "DSD.RS485.2.PIC_2310PV",
          col8: "DSD.RS485.2.PIC_2310PV",
          col9: "DSD.RS485.2.PIC_2310PV",
          col10: "DSD.RS485.2.PIC_2310PV",
          col11: "DSD.RS485.2.PIC_2310PV",
          col12: "DSD.RS485.2.PIC_2310PV",
          col13: "POP_SCADA_TAG_UPDATE",
        },
        {
          idx: 23,
          col1: "Quench Air Temp",
          col2: "",
          col3: "℃",
          col4: "DSD.2.TE_2310T",
          col5: "DSD.2.TE_2310T",
          col6: "DSD.2.TE_2310T",
          col7: "DSD.2.TE_2310T",
          col8: "DSD.2.TE_2310T",
          col9: "DSD.2.TE_2310T",
          col10: "DSD.2.TE_2310T",
          col11: "DSD.2.TE_2310T",
          col12: "DSD.2.TE_2310T",
          col13: "POP_SCADA_TAG_UPDATE",
        },
        {
          idx: 24,
          col1: "Quench Air Level",
          col2: "#1",
          col3: "mmH2O",
          col4: "DSD.2.DPT_2311P",
          col5: "DSD.2.DPT_2321P",
          col6: "DSD.2.DPT_2331P",
          col7: "DSD.2.DPT_2341P",
          col8: "DSD.2.DPT_2351P",
          col9: "DSD.2.DPT_2361P",
          col10: "DSD.2.DPT_2371P",
          col11: "DSD.2.DPT_2381P",
          col12: "DSD.2.DPT_2391P",
          col13: "POP_SCADA_TAG_UPDATE",
        },
        {
          idx: 25,
          col1: "Quench Air Level",
          col2: "#2",
          col3: "mmH2O",
          col4: "DSD.2.DPT_2312P",
          col5: "DSD.2.DPT_2322P",
          col6: "DSD.2.DPT_2332P",
          col7: "DSD.2.DPT_2342P",
          col8: "DSD.2.DPT_2352P",
          col9: "DSD.2.DPT_2362P",
          col10: "DSD.2.DPT_2372P",
          col11: "DSD.2.DPT_2382P",
          col12: "DSD.2.DPT_2392P",
          col13: "POP_SCADA_TAG_UPDATE",
        },
        {
          idx: 26,
          col1: "Quench Air Level",
          col2: "#3",
          col3: "mmH2O",
          col4: "DSD.2.DPT_2313P",
          col5: "DSD.2.DPT_2323P",
          col6: "DSD.2.DPT_2333P",
          col7: "DSD.2.DPT_2343P",
          col8: "DSD.2.DPT_2353P",
          col9: "DSD.2.DPT_2363P",
          col10: "DSD.2.DPT_2373P",
          col11: "DSD.2.DPT_2383P",
          col12: "DSD.2.DPT_2393P",
          col13: "POP_SCADA_TAG_UPDATE",
        },
        {
          idx: 27,
          col1: "Quench Air Level",
          col2: "#4",
          col3: "mmH2O",
          col4: "DSD.2.DPT_2314P",
          col5: "DSD.2.DPT_2324P",
          col6: "DSD.2.DPT_2334P",
          col7: "DSD.2.DPT_2344P",
          col8: "DSD.2.DPT_2354P",
          col9: "DSD.2.DPT_2364P",
          col10: "DSD.2.DPT_2374P",
          col11: "DSD.2.DPT_2384P",
          col12: "DSD.2.DPT_2394P",
          col13: "POP_SCADA_TAG_UPDATE",
        },
        {
          idx: 28,
          col1: "Quench Air Level",
          col2: "#5",
          col3: "mmH2O",
          col4: "N/A",
          col5: "N/A",
          col6: "N/A",
          col7: "N/A",
          col8: "DSD.2.DPT_2355P",
          col9: "DSD.2.DPT_2365P",
          col10: "DSD.2.DPT_2375P",
          col11: "DSD.2.DPT_2385P",
          col12: "DSD.2.DPT_2395P",
          col13: "POP_SCADA_TAG_UPDATE",
        },
        {
          idx: 29,
          col1: "Quench Air Level",
          col2: "#6",
          col3: "mmH2O",
          col4: "N/A",
          col5: "N/A",
          col6: "N/A",
          col7: "N/A",
          col8: "DSD.2.DPT_2356P",
          col9: "DSD.2.DPT_2366P",
          col10: "DSD.2.DPT_2376P",
          col11: "DSD.2.DPT_2386P",
          col12: "DSD.2.DPT_2396P",
          col13: "POP_SCADA_TAG_UPDATE",
        },
        // block
        /* {
          idx: 36,
          col1: "G/R Speed",
          col2: "TGR",
          col3: "mpm",
          col4: "r1_speed_#11",
          col5: "r1_speed_#12",
          col6: "r1_speed_#13",
          col7: "r1_speed_#14",
          col8: "r1_speed_#15",
          col9: "r1_speed_#16",
          col10: "r1_speed_#17",
          col11: "r1_speed_#18",
          col12: "r1_speed_#19",
          col13: "POP_SMU_EVENT_ROLL",
        },
        {
          idx: 37,
          col1: "G/R Speed",
          col2: "GR1",
          col3: "mpm",
          col4: "r3_speed_#11",
          col5: "r3_speed_#12",
          col6: "r3_speed_#13",
          col7: "r3_speed_#14",
          col8: "r3_speed_#15",
          col9: "r3_speed_#16",
          col10: "r3_speed_#17",
          col11: "r3_speed_#18",
          col12: "r3_speed_#19",
          col13: "POP_SMU_EVENT_ROLL",
        },
        {
          idx: 38,
          col1: "G/R Speed",
          col2: "GR2",
          col3: "mpm",
          col4: "r5_speed_#11",
          col5: "r5_speed_#12",
          col6: "r5_speed_#13",
          col7: "r5_speed_#14",
          col8: "r5_speed_#15",
          col9: "r5_speed_#16",
          col10: "r5_speed_#17",
          col11: "r5_speed_#18",
          col12: "r5_speed_#19",
          col13: "POP_SMU_EVENT_ROLL",
        },
        {
          idx: 39,
          col1: "G/R Speed",
          col2: "GR3",
          col3: "mpm",
          col4: "r7_speed_#11",
          col5: "r7_speed_#12",
          col6: "r7_speed_#13",
          col7: "r7_speed_#14",
          col8: "r7_speed_#15",
          col9: "r7_speed_#16",
          col10: "r7_speed_#17",
          col11: "r7_speed_#18",
          col12: "r7_speed_#19",
          col13: "POP_SMU_EVENT_ROLL",
        },
        {
          idx: 40,
          col1: "G/R Speed",
          col2: "GR4",
          col3: "mpm",
          col4: "r9_speed_#11",
          col5: "r9_speed_#12",
          col6: "r9_speed_#13",
          col7: "r9_speed_#14",
          col8: "r9_speed_#15",
          col9: "r9_speed_#16",
          col10: "r9_speed_#17",
          col11: "r9_speed_#18",
          col12: "r9_speed_#19",
          col13: "POP_SMU_EVENT_ROLL",
        },
        {
          idx: 41,
          col1: "G/R Speed",
          col2: "GR5",
          col3: "mpm",
          col4: "r11_speed_#11",
          col5: "r11_speed_#12",
          col6: "r11_speed_#13",
          col7: "r11_speed_#14",
          col8: "r11_speed_#15",
          col9: "r11_speed_#16",
          col10: "r11_speed_#17",
          col11: "r11_speed_#18",
          col12: "r11_speed_#19",
          col13: "POP_SMU_EVENT_ROLL",
        }, */
        // #block
        // block
        /* {
          idx: 42,
          col1: "Winder Speed",
          col2: "W/D",
          col3: "mpm",
          col4: "windingspeed_#11",
          col5: "windingspeed_#12",
          col6: "windingspeed_#13",
          col7: "windingspeed_#14",
          col8: "windingspeed_#15",
          col9: "windingspeed_#16",
          col10: "windingspeed_#17",
          col11: "windingspeed_#18",
          col12: "windingspeed_#19",
          col13: "POP_SMU_YBMSPARAM",
        }, */
        // #block
        // block
        /* {
          idx: 43,
          col1: "G/R Temp",
          col2: "GR1",
          col3: "℃",
          col4: "ht2_temp_#11",
          col5: "ht2_temp_#12",
          col6: "ht2_temp_#13",
          col7: "ht2_temp_#14",
          col8: "ht2_temp_#15",
          col9: "ht2_temp_#16",
          col10: "ht2_temp_#17",
          col11: "ht2_temp_#18",
          col12: "ht2_temp_#19",
          col13: "POP_SMU_EVENT_HEATER",
        },
        {
          idx: 44,
          col1: "G/R Temp",
          col2: "GR2",
          col3: "℃",
          col4: "ht4_temp_#11",
          col5: "ht4_temp_#12",
          col6: "ht4_temp_#13",
          col7: "ht4_temp_#14",
          col8: "ht4_temp_#15",
          col9: "ht4_temp_#16",
          col10: "ht4_temp_#17",
          col11: "ht4_temp_#18",
          col12: "ht4_temp_#19",
          col13: "POP_SMU_EVENT_HEATER",
        },
        {
          idx: 45,
          col1: "G/R Temp",
          col2: "GR3",
          col3: "℃",
          col4: "ht6_temp_#11",
          col5: "ht6_temp_#12",
          col6: "ht6_temp_#13",
          col7: "ht6_temp_#14",
          col8: "ht6_temp_#15",
          col9: "ht6_temp_#16",
          col10: "ht6_temp_#17",
          col11: "ht6_temp_#18",
          col12: "ht6_temp_#19",
          col13: "POP_SMU_EVENT_HEATER",
        },
        {
          idx: 46,
          col1: "G/R Temp",
          col2: "GR4",
          col3: "℃",
          col4: "ht8_temp_#11",
          col5: "ht8_temp_#12",
          col6: "ht8_temp_#13",
          col7: "ht8_temp_#14",
          col8: "ht8_temp_#15",
          col9: "ht8_temp_#16",
          col10: "ht8_temp_#17",
          col11: "ht8_temp_#18",
          col12: "ht8_temp_#19",
          col13: "POP_SMU_EVENT_HEATER",
        },
        {
          idx: 47,
          col1: "G/R Temp",
          col2: "GR5",
          col3: "℃",
          col4: "ht10_temp_#11",
          col5: "ht10_temp_#12",
          col6: "ht10_temp_#13",
          col7: "ht10_temp_#14",
          col8: "ht10_temp_#15",
          col9: "ht10_temp_#16",
          col10: "ht10_temp_#17",
          col11: "ht10_temp_#18",
          col12: "ht10_temp_#19",
          col13: "POP_SMU_EVENT_HEATER",
        }, */
        // #block
        // block
        /* {
          idx: 48,
          col1: "Through put",
          col2: "",
          col3: "g/min",
          col4: "THROUGHPUT_#11",
          col5: "THROUGHPUT_#12",
          col6: "THROUGHPUT_#13",
          col7: "THROUGHPUT_#14",
          col8: "THROUGHPUT_#15",
          col9: "THROUGHPUT_#16",
          col10: "THROUGHPUT_#17",
          col11: "THROUGHPUT_#18",
          col12: "THROUGHPUT_#19",
          col13: "POP_SMU_GPINFO",
        },  */
        // # block
      ];
      const newTempDataRow = this.lst_line === "#1" ? tempDataRow : tempDataRow2;
      //END-this create a mapping array to map all the data's value to the table

      //this merge others tables and SCADA's data to one array of data
      let merged_array = { ...monitoring_data_obj, ...tempData };
      monitoring_data_obj = merged_array;
      //END-this merge others tables and SCADA's data to one array of data

      //this re-format the mapping array's header, avoid special character causing errors
      newTempDataRow.forEach((e) => {        
        for (var key in e) {
          let obj = "";
          if (key != "col1" && key != "col2" && key != "col3") {
            if (typeof e[key] === "string") {
              obj = e[key].replace(/\./g, "_");              
            }
          }
          if (monitoring_data_obj.hasOwnProperty(obj)) {
            e[key] = monitoring_data_obj[obj];
            // console.log(e[key])
          } else {
            if (obj != "N/A" && obj != "POP_SCADA_TAG_UPDATE" && obj != "POP_SMU_EVENT_ROLL" && obj != "POP_SMU_EVENT_HEATER" && obj != "POP_SMU_YBMSPARAM" && obj != "") {
              e[key] = 0;
            }
          }
        }
      });
      //END-this re-format the mapping array's header, avoid special character causing errors
      //this apply the data to the table, and refresh after every minutes
      // this.rows = tempDataRow;
      for (let i = 0; i < newTempDataRow.length; i++) {
        let e = newTempDataRow[i];

        for (const key in e) {
          if (Object.hasOwnProperty.call(e, key) && key != "idx" && key != "col1" && key != "col2" && key != "col3") {
            let _e = e[key];
            e[key] = { val: _e, stats: "nc" };
          }
        }
      }
      if (this.rows.length > 0) {
        // console.log("1", this.rows)
        for (let i = 0; i < this.rows.length; i++) {
          let e = this.rows[i];
          let _e = newTempDataRow[i];
          // console.log("_e:", _e)
          for (const key in e) {
            if (
              Object.hasOwnProperty.call(e, key) &&
              key != "idx" &&
              key != "col1" &&
              key != "col2" &&
              key != "col3"
            ) {
              // console.log(key)
              let x = e[key]; // e ? e[key] : "";
              /* if(e && e[key]) {
                x = e[key];
              } */                            
              let _x = _e[key]; // _e ? _e[key] : "";
              /* if(_e[key]) {
                _x = _e[key];
              } */
              
              /* console.log("x:", x)
              console.log("_x:", _x) */

              if (x.val === _x.val) {
                x.val = _x.val;
                x.stats = "nc";
              } else {
                x.val = _x.val;
                x.stats = "c";
                //console.log(_x.val)
              }
            }
          }
        }
      } else {
        // console.log("2")
        this.rows = newTempDataRow;
        // console.log(this.rows)
      }
      // console.log("rows:", this.rows)
      this.key++;

      // await this.wait(60000)
      //  this.getMonitoringData()
      //END-this apply the data to the table, and refresh after every minutes
    },
    getRowspan(row) {
      let col1 = row.col1;
      let _rows = this.rows.filter((q) => q["col1"] == col1);
      let startRow = _rows[0].idx;
      let endRow = _rows[_rows.length - 1].idx;

      return {
        rowIdx: row.idx,
        start: startRow,
        end: endRow,
        rowspan: endRow - startRow + 1,
      };
    },
    getRowspan2(row, arr) {
      let col1 = row.itemName1;
      let _rows = arr.filter((q) => q["itemName1"] == col1);

      if(_rows.length) {
        let startRow = _rows[0].idx;
        let endRow = _rows[_rows.length - 1].idx;

        return {
          rowIdx: row.idx,
          start: startRow,
          end: endRow,
          rowspan: endRow - startRow + 1,
        };
      }
    },
    renderBorder(idx, colNo) {
      switch (idx) {
        case 0:
          if(colNo === "col4") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col5") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col6") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col7") {
            return "border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col8") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col9") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col10") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col11") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col12") {
            return "border-bottom: 1px solid #FAFAFA;";
          }
        case 1:
          if(colNo === "col4") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col5") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col6") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col7") {
            return "border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col8") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col9") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col10") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col11") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col12") {
            return "border-bottom: 1px solid #FAFAFA;";
          }
        case 2:          
          if(colNo === "col4") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col5") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col6") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col7") {
            return "border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col8") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col9") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col10") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col11") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col12") {
            return "border-bottom: 1px solid #FAFAFA;";
          }
        case 3:          
          if(colNo === "col4") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col5") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col6") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col7") {
            return "border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col8") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col9") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col10") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col11") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col12") {
            return "border-bottom: 1px solid #FAFAFA;";
          }
        case 4:          
          if(colNo === "col4") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col5") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col6") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col7") {
            return "border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col8") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col9") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col10") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col11") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col12") {
            return "border-bottom: 1px solid #FAFAFA;";
          }
        case 5:          
          if(colNo === "col4") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col5") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col6") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col7") {
            return "";
          } else if(colNo === "col8") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col9") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col10") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col11") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col12") {
            return "";
          }
        case 6:          
          if(colNo === "col4") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col5") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col6") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col7") {
            return "";
          } else if(colNo === "col8") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col9") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col10") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col11") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col12") {
            return "";
          }
        case 7:          
          if(colNo === "col4") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col5") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col6") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col7") {
            return "";
          } else if(colNo === "col8") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col9") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col10") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col11") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col12") {
            return "";
          }
        case 8:
          if(colNo === "col4") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col5") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col6") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col7") {
            return "";
          } else if(colNo === "col8") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col9") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col10") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col11") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col12") {
            return "";
          }
        case 9:          
          if(colNo === "col4") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col5") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col6") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col7") {
            return "border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col8") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col9") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col10") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col11") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col12") {
            return "border-bottom: 1px solid #FAFAFA;";
          }
        case 10:          
          if(colNo === "col4") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col5") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col6") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col7") {
            return "border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col8") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col9") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col10") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col11") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col12") {
            return "border-bottom: 1px solid #FAFAFA;";
          }        
        case 11:          
          if(colNo === "col4") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col5") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col6") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col7") {
            return "";
          } else if(colNo === "col8") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col9") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col10") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col11") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col12") {
            return "";
          }          
        case 12:          
          if(colNo === "col4") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col5") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col6") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col7") {
            return "";
          } else if(colNo === "col8") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col9") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col10") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col11") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col12") {
            return "";
          }
        case 13:          
          if(colNo === "col4") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col5") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col6") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col7") {
            return "";
          } else if(colNo === "col8") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col9") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col10") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col11") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col12") {
            return "";
          }
        case 14:          
          if(colNo === "col4") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col5") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col6") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col7") {
            return "";
          } else if(colNo === "col8") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col9") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col10") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col11") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col12") {
            return "";
          }
        case 15:          
          if(colNo === "col4") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col5") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col6") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col7") {
            return "";
          } else if(colNo === "col8") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col9") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col10") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col11") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col12") {
            return "";
          }
        case 16:          
          if(colNo === "col4") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col5") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col6") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col7") {
            return "border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col8") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col9") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col10") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col11") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col12") {
            return "border-bottom: 1px solid #FAFAFA;";
          }
        case 17:          
          if(colNo === "col4") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col5") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col6") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col7") {
            return "border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col8") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col9") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col10") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col11") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col12") {
            return "border-bottom: 1px solid #FAFAFA;";
          }
        case 18:          
          if(colNo === "col4") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col5") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col6") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col7") {
            return "border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col8") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col9") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col10") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col11") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col12") {
            return "border-bottom: 1px solid #FAFAFA;";
          }
        case 19:
          if(colNo === "col4") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col5") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col6") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col7") {
            return "border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col8") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col9") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col10") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col11") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col12") {
            return "border-bottom: 1px solid #FAFAFA;";
          }
        case 20:          
          if(colNo === "col4") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col5") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col6") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col7") {
            return "border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col8") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col9") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col10") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col11") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col12") {
            return "border-bottom: 1px solid #FAFAFA;";
          }
        case 21:          
          if(colNo === "col4") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col5") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col6") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col7") {
            return "";
          } else if(colNo === "col8") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col9") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col10") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col11") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col12") {
            return "";
          }
        case 22:          
          if(colNo === "col4") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col5") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col6") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col7") {
            return "";
          } else if(colNo === "col8") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col9") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col10") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col11") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col12") {
            return "";
          }
        case 23:          
          if(colNo === "col4") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col5") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col6") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col7") {
            return "";
          } else if(colNo === "col8") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col9") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col10") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col11") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col12") {
            return "";
          }
        case 24:          
          if(colNo === "col4") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col5") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col6") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col7") {
            return "border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col8") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col9") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col10") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col11") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col12") {
            return "border-bottom: 1px solid #FAFAFA;";
          }
        case 25:          
          if(colNo === "col4") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col5") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col6") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col7") {
            return "border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col8") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col9") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col10") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col11") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col12") {
            return "border-bottom: 1px solid #FAFAFA;";
          }
        case 26:          
          if(colNo === "col4") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col5") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col6") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col7") {
            return "border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col8") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col9") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col10") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col11") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col12") {
            return "border-bottom: 1px solid #FAFAFA;";
          }
        case 27:          
          if(colNo === "col4") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col5") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col6") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col7") {
            return "border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col8") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col9") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col10") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col11") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col12") {
            return "border-bottom: 1px solid #FAFAFA;";
          }
        case 28:          
          if(colNo === "col4") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col5") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col6") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col7") {
            return "border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col8") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col9") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col10") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col11") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col12") {
            return "border-bottom: 1px solid #FAFAFA;";
          }
        case 29:
          if(colNo === "col4") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col5") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col6") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col7") {
            return "";
          } else if(colNo === "col8") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col9") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col10") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col11") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col12") {
            return "";
          }
        case 30:          
          if(colNo === "col4") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col5") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col6") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col7") {
            return "border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col8") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col9") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col10") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col11") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col12") {
            return "border-bottom: 1px solid #FAFAFA;";
          }
        case 31:          
          if(colNo === "col4") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col5") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col6") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col7") {
            return "border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col8") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col9") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col10") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col11") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col12") {
            return "border-bottom: 1px solid #FAFAFA;";
          }
        case 32:          
          if(colNo === "col4") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col5") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col6") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col7") {
            return "border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col8") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col9") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col10") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col11") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col12") {
            return "border-bottom: 1px solid #FAFAFA;";
          }
        case 33:          
          if(colNo === "col4") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col5") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col6") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col7") {
            return "border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col8") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col9") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col10") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col11") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col12") {
            return "border-bottom: 1px solid #FAFAFA;";
          }
        case 34:          
          if(colNo === "col4") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col5") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col6") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col7") {
            return "border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col8") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col9") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col10") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col11") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col12") {
            return "border-bottom: 1px solid #FAFAFA;";
          }
        case 35:          
          if(colNo === "col4") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col5") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col6") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col7") {
            return "";
          } else if(colNo === "col8") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col9") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col10") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col11") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col12") {
            return "";
          }
        case 36:          
          if(colNo === "col4") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col5") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col6") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col7") {
            return "";
          } else if(colNo === "col8") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col9") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col10") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col11") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col12") {
            return "";
          }
        case 37:          
          if(colNo === "col4") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col5") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col6") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col7") {
            return "border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col8") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col9") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col10") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col11") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col12") {
            return "border-bottom: 1px solid #FAFAFA;";
          }
        case 38:          
          if(colNo === "col4") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col5") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col6") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col7") {
            return "border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col8") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col9") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col10") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col11") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col12") {
            return "border-bottom: 1px solid #FAFAFA;";
          }
        case 39:
          if(colNo === "col4") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col5") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col6") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col7") {
            return "border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col8") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col9") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col10") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col11") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col12") {
            return "border-bottom: 1px solid #FAFAFA;";
          }
        case 40:          
          if(colNo === "col4") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col5") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col6") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col7") {
            return "border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col8") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col9") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col10") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col11") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col12") {
            return "border-bottom: 1px solid #FAFAFA;";
          }
        case 41:          
          if(colNo === "col4") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col5") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col6") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col7") {
            return "border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col8") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col9") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col10") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col11") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col12") {
            return "border-bottom: 1px solid #FAFAFA;";
          }
        case 42:          
          if(colNo === "col4") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col5") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col6") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col7") {
            return "";
          } else if(colNo === "col8") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col9") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col10") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col11") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col12") {
            return "";
          }
        case 43:          
          if(colNo === "col4") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col5") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col6") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col7") {
            return "";
          } else if(colNo === "col8") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col9") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col10") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col11") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col12") {
            return "";
          }
        case 44:          
          if(colNo === "col4") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col5") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col6") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col7") {
            return "border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col8") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col9") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col10") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col11") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col12") {
            return "border-bottom: 1px solid #FAFAFA;";
          }
        case 45:          
          if(colNo === "col4") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col5") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col6") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col7") {
            return "border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col8") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col9") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col10") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col11") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col12") {
            return "border-bottom: 1px solid #FAFAFA;";
          }
        case 46:          
          if(colNo === "col4") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col5") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col6") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col7") {
            return "border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col8") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col9") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col10") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col11") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col12") {
            return "border-bottom: 1px solid #FAFAFA;";
          }
        case 47:          
          if(colNo === "col4") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col5") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col6") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col7") {
            return "border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col8") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col9") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col10") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col11") {
            return "border-right: 1px solid #FAFAFA; border-bottom: 1px solid #FAFAFA;";
          } else if(colNo === "col12") {
            return "border-bottom: 1px solid #FAFAFA;";
          }
        case 48:          
          if(colNo === "col4") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col5") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col6") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col7") {
            return "";
          } else if(colNo === "col8") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col9") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col10") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col11") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col12") {
            return "";
          }
        case 49:
          if(colNo === "col4") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col5") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col6") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col7") {
            return "";
          } else if(colNo === "col8") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col9") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col10") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col11") {
            return "border-right: 1px solid #FAFAFA;";
          } else if(colNo === "col12") {
            return "";
          }
        default:
          break;
      }
    },
    async getMonitoringData2() {
      // console.log("getMonitoringData2!");
      try {
        this.isProcessing = true;
        var winderSpeedArray = [];
        var throughputArray = [];
        var grSpeedArray = [];
        var grTempArray = [];

        var orSpeedArray = [];
        var wdSpeedArray = [];
        var gpSpeedArray = [];

        const winderSpeed = await this._callProcedure("mes_sel_meyn100_select_monitoring_winder_speed", [
          this.lst_line.substring(1)
        ]);
        // console.log("winderSpeed:", winderSpeed)
        winderSpeed.forEach((item, index) => {
          const obj = {
            itemName1: "Winder Speed",
            itemName2: "W/D",
            unit: "mpm",
            idx: index,
            key: "Winder Speed",
          };
          const newItem = Object.assign(item, obj)
          winderSpeedArray.push(newItem)
        })
        this.winderSpeedArr = [...winderSpeedArray];

        const throughput = await this._callProcedure("mes_sel_meyn100_select_monitoring_throughput", [
          this.lst_line.substring(1)
        ]);
        // console.log("throughput:", throughput)
        throughput.forEach((item, index) => {
          const obj = {
            itemName1: "Through put",
            itemName2: "",
            unit: "g/min",
            idx: index,
            key: "Through put",
          };
          const newItem = Object.assign(item, obj)
          throughputArray.push(newItem)
        })
        this.throughputArr = [...throughputArray];

        const grSpeed = await this._callProcedure("mes_sel_meyn100_select_monitoring_gr_speed", [
          this.lst_line.substring(1)
        ]);
        // console.log("grSpeed:", grSpeed)
        grSpeed.forEach((item, index) => {
          const obj = {
            itemName1: "G/R Speed",
            itemName2: index === 0 ? "TGR" : `GR${index}`,
            unit: "mpm",
            idx: index,
            key: index === 0 ? "TGR" : `GRS${index}`,
          };
          const newItem = Object.assign(item, obj)
          grSpeedArray.push(newItem)
        })
        // console.log("grSpeedArray:", this.grSpeedArray)
        this.grSpeedArr = [...grSpeedArray]

        const grTemp = await this._callProcedure("mes_sel_meyn100_select_monitoring_gr_temp", [
          this.lst_line.substring(1)
        ]);
        // console.log("grTemp:", grTemp)
        grTemp.forEach((item, index) => {
          const obj = {
            itemName1: "G/R Temp",
            itemName2: `GR${index+1}`,
            unit: "℃",
            idx: index+1,
            key: `GRT${index+1}`,
          };
          const newItem = Object.assign(item, obj)
          grTempArray.push(newItem)
        })
        // console.log("grTempArray:", this.grTempArray);
        this.grTempArr = [...grTempArray];

        // const orSpeed = await this._callProcedure("mes_sel_meyn100_select_monitoring_or_speed", [
        //   this.lst_line.substring(1)
        // ]);
        // // console.log("orSpeed:", orSpeed)
        // orSpeed.forEach((item, index) => {
        //   const obj = {
        //     itemName1: "Oil Roller Speed",
        //     itemName2: "",
        //     unit: "r/min",
        //     idx: index,
        //     key: "Oil Roller Speed",
        //   };
        //   const newItem = Object.assign(item, obj)
        //   orSpeedArray.push(newItem)
        // })
        // // console.log("orSpeedArray:", this.orSpeedArray);
        // this.orSpeedArr = [...orSpeedArray];

        const wdSpeed = await this._callProcedure("mes_sel_meyn100_select_monitoring_wd_speed", [
          this.lst_line.substring(1)
        ]);
        // console.log("orSpeed:", orSpeed)
        wdSpeed.forEach((item, index) => {
          const obj = {
            itemName1: "W/D Speed",
            itemName2: "Setting W/D Speed",
            unit: "mpm",
            idx: index,
            key: "W/D Speed",
          };
          const newItem = Object.assign(item, obj)
          wdSpeedArray.push(newItem)
        })
        // console.log("wdSpeedArray:", this.wdSpeedArray);
        this.wdSpeedArr = [...wdSpeedArray];

        // const gpSpeed = await this._callProcedure("mes_sel_meyn100_select_monitoring_gp_speed", [
        //   this.lst_line.substring(1)
        // ]);
        // // console.log("gpSpeed:", gpSpeed)
        // gpSpeed.forEach((item, index) => {
        //   const obj = {
        //     itemName1: "G/P Speed",
        //     itemName2: "",
        //     unit: "mpm",
        //     idx: index,
        //     key: "G/P Speed",
        //   };
        //   const newItem = Object.assign(item, obj)
        //   gpSpeedArray.push(newItem)
        // })
        // // console.log("gpSpeedArray:", this.gpSpeedArray);
        // this.gpSpeedArr = [...gpSpeedArray];

        this.isProcessing = false;
      } catch (error) {
        this.isProcessing = false;
        console.log("getMonitoringData2-catch exception:", error.message)        
      }
    }
  },
};
/*==================================================================== END export default  ========================================================================================*/
</script>
<!-- ================================================================= END SCRIPT  ============================================================================================== -->

<style scoped>
  .custom-loader {
    animation: loader 1s infinite;
    display: flex;
  }
  @-moz-keyframes loader {
    from {
      transform: rotate(0);
    }
    to {
      transform: rotate(360deg);
    }
  }
  @-webkit-keyframes loader {
    from {
      transform: rotate(0);
    }
    to {
      transform: rotate(360deg);
    }
  }
  @-o-keyframes loader {
    from {
      transform: rotate(0);
    }
    to {
      transform: rotate(360deg);
    }
  }
  @keyframes loader {
    from {
      transform: rotate(0);
    }
    to {
      transform: rotate(360deg);
    }
  }
</style>