window.__answerXml = `<xml xmlns="https://developers.google.com/blockly/xml" platform="scratch">
  <variables>
    <variable type="other" id="var_1">零用錢</variable>
    <variable type="other" id="var_2">價錢</variable>
    <variable type="other" id="var_3">換瓶數</variable>
    <variable type="other" id="var_4">總瓶數</variable>
    <variable type="other" id="var_5">剩下的錢</variable>
    <variable type="other" id="var_6">空瓶</variable>
    <variable type="other" id="var_7">換到瓶數</variable>
  </variables>
  <block type="javascript_start_scratch" id="blk_start" x="30" y="30">
    <next>
      <block type="javascript_data_input_scratch" id="blk_input1">
        <value name="TEXT">
          <shadow type="text_noquotes" id="shd2">
            <field name="TEXT"></field>
          </shadow>
        </value>
        <next>
          <block type="variables_set_other" id="blk_set4">
            <field name="VAR" id="var_1" variabletype="other">零用錢</field>
            <value name="VALUE">
              <shadow type="text_noquotes" id="shd5">
                <field name="TEXT">0</field>
              </shadow>
              <block type="javascript_data_input_get_scratch" id="blk_answer3"></block>
            </value>
            <next>
              <block type="javascript_data_input_scratch" id="blk_input6">
                <value name="TEXT">
                  <shadow type="text_noquotes" id="shd7">
                    <field name="TEXT"></field>
                  </shadow>
                </value>
                <next>
                  <block type="variables_set_other" id="blk_set9">
                    <field name="VAR" id="var_2" variabletype="other">價錢</field>
                    <value name="VALUE">
                      <shadow type="text_noquotes" id="shd10">
                        <field name="TEXT">0</field>
                      </shadow>
                      <block type="javascript_data_input_get_scratch" id="blk_answer8"></block>
                    </value>
                    <next>
                      <block type="javascript_data_input_scratch" id="blk_input11">
                        <value name="TEXT">
                          <shadow type="text_noquotes" id="shd12">
                            <field name="TEXT"></field>
                          </shadow>
                        </value>
                        <next>
                          <block type="variables_set_other" id="blk_set14">
                            <field name="VAR" id="var_3" variabletype="other">換瓶數</field>
                            <value name="VALUE">
                              <shadow type="text_noquotes" id="shd15">
                                <field name="TEXT">0</field>
                              </shadow>
                              <block type="javascript_data_input_get_scratch" id="blk_answer13"></block>
                            </value>
                            <next>
                              <block type="variables_set_other" id="blk_set16">
                                <field name="VAR" id="var_4" variabletype="other">總瓶數</field>
                                <value name="VALUE">
                                  <shadow type="text_noquotes" id="shd17">
                                    <field name="TEXT">0</field>
                                  </shadow>
                                  <block type="math_round" id="blk_round18">
                                    <field name="OP">ROUNDDOWN</field>
                                    <value name="NUM">
                                      <shadow type="math_number" id="shd19">
                                        <field name="NUM">0</field>
                                      </shadow>
                                      <block type="math_arithmetic" id="blk_arith20">
                                        <field name="OP">DIVIDE</field>
                                        <value name="A">
                                          <shadow type="math_number" id="shd21">
                                            <field name="NUM">0</field>
                                          </shadow>
                                          <block type="variables_get_other" id="blk_get22">
                                            <field name="VAR" id="var_1" variabletype="other">零用錢</field>
                                          </block>
                                        </value>
                                        <value name="B">
                                          <shadow type="math_number" id="shd23">
                                            <field name="NUM">0</field>
                                          </shadow>
                                          <block type="variables_get_other" id="blk_get24">
                                            <field name="VAR" id="var_2" variabletype="other">價錢</field>
                                          </block>
                                        </value>
                                      </block>
                                    </value>
                                  </block>
                                </value>
                                <next>
                                  <block type="variables_set_other" id="blk_set25">
                                    <field name="VAR" id="var_5" variabletype="other">剩下的錢</field>
                                    <value name="VALUE">
                                      <shadow type="text_noquotes" id="shd26">
                                        <field name="TEXT">0</field>
                                      </shadow>
                                      <block type="math_modulo" id="blk_mod27">
                                        <value name="DIVIDEND">
                                          <shadow type="math_number" id="shd28">
                                            <field name="NUM">0</field>
                                          </shadow>
                                          <block type="variables_get_other" id="blk_get29">
                                            <field name="VAR" id="var_1" variabletype="other">零用錢</field>
                                          </block>
                                        </value>
                                        <value name="DIVISOR">
                                          <shadow type="math_number" id="shd30">
                                            <field name="NUM">0</field>
                                          </shadow>
                                          <block type="variables_get_other" id="blk_get31">
                                            <field name="VAR" id="var_2" variabletype="other">價錢</field>
                                          </block>
                                        </value>
                                      </block>
                                    </value>
                                    <next>
                                      <block type="variables_set_other" id="blk_set32">
                                        <field name="VAR" id="var_6" variabletype="other">空瓶</field>
                                        <value name="VALUE">
                                          <shadow type="text_noquotes" id="shd33">
                                            <field name="TEXT">0</field>
                                          </shadow>
                                          <block type="variables_get_other" id="blk_get34">
                                            <field name="VAR" id="var_4" variabletype="other">總瓶數</field>
                                          </block>
                                        </value>
                                        <next>
                                          <block type="controls_whileUntil_scratch" id="blk_while35">
                                            <field name="MODE">WHILE</field>
                                            <value name="BOOL">
                                              <block type="logic_compare" id="blk_cmp36">
                                                <field name="OP">GTE</field>
                                                <value name="A">
                                                  <shadow type="text_noquotes" id="shd37">
                                                    <field name="TEXT">0</field>
                                                  </shadow>
                                                  <block type="variables_get_other" id="blk_get38">
                                                    <field name="VAR" id="var_6" variabletype="other">空瓶</field>
                                                  </block>
                                                </value>
                                                <value name="B">
                                                  <shadow type="text_noquotes" id="shd39">
                                                    <field name="TEXT">0</field>
                                                  </shadow>
                                                  <block type="variables_get_other" id="blk_get40">
                                                    <field name="VAR" id="var_3" variabletype="other">換瓶數</field>
                                                  </block>
                                                </value>
                                              </block>
                                            </value>
                                            <statement name="DO">
                                              <block type="variables_set_other" id="blk_set41">
                                                <field name="VAR" id="var_7" variabletype="other">換到瓶數</field>
                                                <value name="VALUE">
                                                  <shadow type="text_noquotes" id="shd42">
                                                    <field name="TEXT">0</field>
                                                  </shadow>
                                                  <block type="math_round" id="blk_round43">
                                                    <field name="OP">ROUNDDOWN</field>
                                                    <value name="NUM">
                                                      <shadow type="math_number" id="shd44">
                                                        <field name="NUM">0</field>
                                                      </shadow>
                                                      <block type="math_arithmetic" id="blk_arith45">
                                                        <field name="OP">DIVIDE</field>
                                                        <value name="A">
                                                          <shadow type="math_number" id="shd46">
                                                            <field name="NUM">0</field>
                                                          </shadow>
                                                          <block type="variables_get_other" id="blk_get47">
                                                            <field name="VAR" id="var_6" variabletype="other">空瓶</field>
                                                          </block>
                                                        </value>
                                                        <value name="B">
                                                          <shadow type="math_number" id="shd48">
                                                            <field name="NUM">0</field>
                                                          </shadow>
                                                          <block type="variables_get_other" id="blk_get49">
                                                            <field name="VAR" id="var_3" variabletype="other">換瓶數</field>
                                                          </block>
                                                        </value>
                                                      </block>
                                                    </value>
                                                  </block>
                                                </value>
                                                <next>
                                                  <block type="math_change_other" id="blk_chg50">
                                                    <field name="VAR" id="var_4" variabletype="other">總瓶數</field>
                                                    <value name="DELTA">
                                                      <shadow type="math_number" id="shd51">
                                                        <field name="NUM">1</field>
                                                      </shadow>
                                                      <block type="variables_get_other" id="blk_get52">
                                                        <field name="VAR" id="var_7" variabletype="other">換到瓶數</field>
                                                      </block>
                                                    </value>
                                                    <next>
                                                      <block type="variables_set_other" id="blk_set53">
                                                        <field name="VAR" id="var_6" variabletype="other">空瓶</field>
                                                        <value name="VALUE">
                                                          <shadow type="text_noquotes" id="shd54">
                                                            <field name="TEXT">0</field>
                                                          </shadow>
                                                          <block type="math_arithmetic" id="blk_arith55">
                                                            <field name="OP">ADD</field>
                                                            <value name="A">
                                                              <shadow type="math_number" id="shd56">
                                                                <field name="NUM">0</field>
                                                              </shadow>
                                                              <block type="math_modulo" id="blk_mod57">
                                                                <value name="DIVIDEND">
                                                                  <shadow type="math_number" id="shd58">
                                                                    <field name="NUM">0</field>
                                                                  </shadow>
                                                                  <block type="variables_get_other" id="blk_get59">
                                                                    <field name="VAR" id="var_6" variabletype="other">空瓶</field>
                                                                  </block>
                                                                </value>
                                                                <value name="DIVISOR">
                                                                  <shadow type="math_number" id="shd60">
                                                                    <field name="NUM">0</field>
                                                                  </shadow>
                                                                  <block type="variables_get_other" id="blk_get61">
                                                                    <field name="VAR" id="var_3" variabletype="other">換瓶數</field>
                                                                  </block>
                                                                </value>
                                                              </block>
                                                            </value>
                                                            <value name="B">
                                                              <shadow type="math_number" id="shd62">
                                                                <field name="NUM">0</field>
                                                              </shadow>
                                                              <block type="variables_get_other" id="blk_get63">
                                                                <field name="VAR" id="var_7" variabletype="other">換到瓶數</field>
                                                              </block>
                                                            </value>
                                                          </block>
                                                        </value>
                                                      </block>
                                                    </next>
                                                  </block>
                                                </next>
                                              </block>
                                            </statement>
                                            <next>
                                              <block type="javascript_data_output_scratch" id="blk_output64">
                                                <value name="TEXT">
                                                  <shadow type="text_noquotes" id="shd65">
                                                    <field name="TEXT"></field>
                                                  </shadow>
                                                  <block type="variables_get_other" id="blk_get66">
                                                    <field name="VAR" id="var_4" variabletype="other">總瓶數</field>
                                                  </block>
                                                </value>
                                                <next>
                                                  <block type="javascript_data_output_scratch" id="blk_output67">
                                                    <value name="TEXT">
                                                      <shadow type="text_noquotes" id="shd68">
                                                        <field name="TEXT"></field>
                                                      </shadow>
                                                      <block type="variables_get_other" id="blk_get69">
                                                        <field name="VAR" id="var_5" variabletype="other">剩下的錢</field>
                                                      </block>
                                                    </value>
                                                    <next>
                                                      <block type="javascript_data_output_scratch" id="blk_output70">
                                                        <value name="TEXT">
                                                          <shadow type="text_noquotes" id="shd71">
                                                            <field name="TEXT"></field>
                                                          </shadow>
                                                          <block type="variables_get_other" id="blk_get72">
                                                            <field name="VAR" id="var_6" variabletype="other">空瓶</field>
                                                          </block>
                                                        </value>
                                                      </block>
                                                    </next>
                                                  </block>
                                                </next>
                                              </block>
                                            </next>
                                          </block>
                                        </next>
                                      </block>
                                    </next>
                                  </block>
                                </next>
                              </block>
                            </next>
                          </block>
                        </next>
                      </block>
                    </next>
                  </block>
                </next>
              </block>
            </next>
          </block>
        </next>
      </block>
    </next>
  </block>
</xml>
`;
